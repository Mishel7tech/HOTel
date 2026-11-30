import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { TraditionalChaiIngredient } from '../../data/ingredients';
import {
  createIngredientFactory,
  disposeThreeGroup,
  isSoftwareWebGL,
} from '../../lib/three/chaiIngredientModels';
import { prefersReducedMotion } from '../../lib/gsap';

interface InteractiveIngredientStageProps {
  ingredient: TraditionalChaiIngredient;
}

/**
 * Interactive 3D Botanical Inspector displaying any of the 9 Traditional Indian
 * Masala Chai ingredients with OrbitControls, studio lighting, and smooth dampened switching.
 */
export function InteractiveIngredientStage({ ingredient }: InteractiveIngredientStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const activeKeyRef = useRef(ingredient.key);
  const switchFnRef = useRef<((key: TraditionalChaiIngredient['key']) => void) | null>(null);

  useEffect(() => {
    activeKeyRef.current = ingredient.key;
    switchFnRef.current?.(ingredient.key);
  }, [ingredient.key]);

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
    const software = isSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !software,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = Math.max(280, container.clientWidth);
    const height = Math.max(320, container.clientHeight);

    renderer.setPixelRatio(software ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'pan-y';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    camera.position.set(0.4, 0.4, 3.6);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = !reduced;
    controls.autoRotateSpeed = 1.45;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.78;

    const hemiLight = new THREE.HemisphereLight(0xdbe8f4, 0x160b06, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6ba, 2.35);
    keyLight.position.set(3.5, 4.8, 4.4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x8fb2cf, 0.55);
    fillLight.position.set(-3.5, 2.0, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xe5b96b, 2.0);
    rimLight.position.set(-4.2, -2.5, -3.8);
    scene.add(rimLight);

    const backAccent = new THREE.DirectionalLight(0xc87a32, 1.15);
    backAccent.position.set(3.0, -3.5, -4.0);
    scene.add(backAccent);

    // Subtle brass pedestal ring underneath the hovering 3D botanical
    const ringGeo = new THREE.TorusGeometry(0.95, 0.008, 12, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd6ae70,
      roughness: 0.3,
      metalness: 0.85,
      transparent: true,
      opacity: 0.45,
    });
    const pedestalRing = new THREE.Mesh(ringGeo, ringMat);
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = -0.82;
    scene.add(pedestalRing);

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    const factory = createIngredientFactory(maxAniso);

    const holder = new THREE.Group();
    scene.add(holder);

    let currentModel: THREE.Group | null = null;
    let targetScale = 1.35;
    let currentScale = 0.01;

    const mountModel = (key: TraditionalChaiIngredient['key']) => {
      if (currentModel) {
        holder.remove(currentModel);
        disposeThreeGroup(currentModel);
        currentModel = null;
      }
      currentModel = factory.build(key, 1.0);
      currentScale = reduced ? targetScale : 0.2;
      holder.scale.setScalar(currentScale);
      holder.rotation.set(0.15, 0, 0);
      holder.add(currentModel);
    };

    switchFnRef.current = mountModel;
    mountModel(activeKeyRef.current);

    let rafId = 0;
    let timerId = 0;
    let contextLost = false;
    let disposed = false;

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed || contextLost) return;
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, Math.round(entry.contentRect.width));
      const h = Math.max(280, Math.round(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };

    const onContextRestored = () => {
      contextLost = false;
      scheduleNext();
    };

    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    let lastTime = performance.now();

    const tick = (now: number) => {
      if (disposed || contextLost) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      currentScale = THREE.MathUtils.damp(currentScale, targetScale, 8, dt);
      holder.scale.setScalar(currentScale);

      if (!reduced) {
        holder.position.y = Math.sin(now * 0.0018) * 0.07;
      }

      controls.update();
      renderer.render(scene, camera);

      if (!reduced) {
        scheduleNext();
      } else {
        // Still allow manual drag updates when reduced motion is active
      }
    };

    const onControlChange = () => {
      if (reduced && !disposed && !contextLost) {
        renderer.render(scene, camera);
      }
    };
    controls.addEventListener('change', onControlChange);

    const scheduleNext = () => {
      if (disposed || contextLost || reduced) return;
      if (software) {
        timerId = window.setTimeout(() => {
          rafId = requestAnimationFrame(tick);
        }, 45);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick(performance.now());

    return () => {
      disposed = true;
      switchFnRef.current = null;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      if (currentModel) {
        disposeThreeGroup(currentModel);
        holder.remove(currentModel);
      }
      ringGeo.dispose();
      ringMat.dispose();
      factory.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col justify-between border border-[#D6AE70]/25 bg-[#120D0A]/80">
      {/* Top Specimen Label */}
      <div className="flex items-center justify-between gap-4 border-b border-[#D6AE70]/15 px-6 py-4">
        <div className="flex items-center gap-3 font-sans text-xs tracking-[0.2em] uppercase text-[#D6AE70]">
          <span className="font-mono tabular-nums">{ingredient.number}</span>
          <span aria-hidden="true">·</span>
          <span>{ingredient.hindiName}</span>
        </div>
        <span className="font-sans text-[11px] tracking-[0.16em] uppercase text-[#F5EBDD]/55">
          Interactive 3D Specimen
        </span>
      </div>

      {/* 3D WebGL Viewport */}
      <div className="relative h-[340px] w-full sm:h-[390px]">
        {webglUnavailable ? (
          <div className="flex h-full items-center justify-center p-8 text-center">
            <p className="font-serif text-xl text-[#F5EBDD]/80">
              {ingredient.ingredient} — {ingredient.purpose}
            </p>
          </div>
        ) : (
          <div ref={stageRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        )}

        <div className="pointer-events-none absolute right-5 bottom-4">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F5EBDD]/45">
            Drag to Rotate 3D Botanical
          </span>
        </div>
      </div>

      {/* Selected Ingredient Tasting Footer */}
      <div className="border-t border-[#D6AE70]/15 bg-[#090807]/60 px-6 py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif text-2xl font-medium text-[#F5EBDD]">
            {ingredient.ingredient}
          </h3>
          <span className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#D6AE70]">
            {ingredient.purpose}
          </span>
        </div>
        <p className="mt-2 font-sans text-sm leading-relaxed text-[#F5EBDD]/75">
          {ingredient.sensoryDetail}
        </p>
      </div>
    </div>
  );
}
