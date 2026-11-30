import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  BONUS_CHAI_BOTANICALS,
  TRADITIONAL_CHAI_INGREDIENTS,
} from '../../data/ingredients';
import {
  createIngredientFactory,
  disposeThreeGroup,
  isSoftwareWebGL,
} from '../../lib/three/chaiIngredientModels';
import { prefersReducedMotion } from '../../lib/gsap';

interface FloatingNode {
  group: THREE.Group;
  baseX: number;
  baseY: number;
  baseZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  bobSpeedY: number;
  bobAmpY: number;
  swaySpeedX: number;
  swayAmpX: number;
  breatheSpeedZ: number;
  breatheAmpZ: number;
  phaseX: number;
  phaseY: number;
  phaseZ: number;
  scrollSpeed: number;
  parallaxFactorX: number;
}

const ALL_FLOATING_KEYS = [
  ...TRADITIONAL_CHAI_INGREDIENTS,
  ...BONUS_CHAI_BOTANICALS,
];

function halton(index: number, base: number): number {
  let result = 0;
  let f = 1 / base;
  let i = index;
  while (i > 0) {
    result += f * (i % base);
    i = Math.floor(i / base);
    f /= base;
  }
  return result;
}

/**
 * Full-viewport ambient WebGL layer scattering 36 real-shaded 3D chai botanicals
 * across natural uneven 3D coordinates (Halton dispersion + multi-axis buoyancy sway)
 * with atmospheric depth fog and rim-lit botanical highlights.
 */
export function AmbientThreeIngredients() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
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
      return;
    }

    renderer.setPixelRatio(software ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090807, 0.014);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      70
    );
    camera.position.set(0, 0, 13);

    // Brand-matched Champagne Gold (#D6AE70) & Warm Amber (#B87935) lighting rig
    const ambientGold = new THREE.AmbientLight(0xd6ae70, 0.42);
    scene.add(ambientGold);

    const hemiLight = new THREE.HemisphereLight(0xf6dfb8, 0x21140f, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe5b4, 2.6);
    keyLight.position.set(7, 8, 10);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb87935, 1.25);
    fillLight.position.set(-7, 2.5, 4.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xd6ae70, 2.45);
    rimLight.position.set(-6, -5, -7);
    scene.add(rimLight);

    const backAccent = new THREE.DirectionalLight(0xc98238, 1.5);
    backAccent.position.set(5, -6, -6);
    scene.add(backAccent);

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    const factory = createIngredientFactory(maxAniso);

    // Scatter 36 botanical instances across non-linear 3D Halton coordinates
    const nodes: FloatingNode[] = [];
    const totalCount = ALL_FLOATING_KEYS.length * 3;
    const verticalSpan = 21;

    for (let i = 0; i < totalCount; i++) {
      const ing = ALL_FLOATING_KEYS[i % ALL_FLOATING_KEYS.length];
      const hx = halton(i + 3, 2);
      const hy = halton(i + 3, 3);
      const hz = halton(i + 3, 5);
      const hs = halton(i + 3, 7);

      // Uneven organic scatter across full viewport width and staggered depth
      const baseX = (hx - 0.5) * 20.5;
      const baseY = (hy - 0.5) * verticalSpan;
      const baseZ = 3.2 - hz * 11.5;

      // Vary silhouette scale naturally from tiny distant spice flecks to sculpted foreground botanicals
      const scale = 0.34 + hs * 0.62;

      const group = factory.build(ing.key, scale);
      group.position.set(baseX, baseY, baseZ);
      group.rotation.set(hx * Math.PI * 2, hy * Math.PI * 2, hz * Math.PI * 2);
      scene.add(group);

      const depthRatio = THREE.MathUtils.clamp((baseZ + 8.3) / 11.5, 0.15, 1);

      nodes.push({
        group,
        baseX,
        baseY,
        baseZ,
        rotSpeedX: (0.09 + hx * 0.24) * (i % 2 === 0 ? 1 : -1),
        rotSpeedY: (0.11 + hy * 0.28) * (i % 3 === 0 ? -1 : 1),
        rotSpeedZ: (0.06 + hz * 0.16) * (i % 2 === 0 ? -1 : 1),
        bobSpeedY: 0.32 + hs * 0.45,
        bobAmpY: 0.25 + hx * 0.45,
        swaySpeedX: 0.24 + hy * 0.38,
        swayAmpX: 0.28 + hz * 0.52,
        breatheSpeedZ: 0.22 + hx * 0.3,
        breatheAmpZ: 0.25 + hs * 0.35,
        phaseX: hx * Math.PI * 2,
        phaseY: hy * Math.PI * 2,
        phaseZ: hz * Math.PI * 2,
        scrollSpeed: 0.0014 + depthRatio * 0.0028,
        parallaxFactorX: 0.15 + depthRatio * 0.4,
      });
    }

    let pointerX = 0;
    let pointerY = 0;
    let dampedPointerX = 0;
    let dampedPointerY = 0;
    let dampedScrollY = window.scrollY;
    let contextLost = false;
    let rafId = 0;
    let timerId = 0;
    let disposed = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onResize = () => {
      if (disposed || contextLost) return;
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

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

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const wrapY = (val: number, span: number) => {
      const half = span * 0.5;
      return ((((val + half) % span) + span) % span) - half;
    };

    let lastTime = performance.now();

    const tick = (now: number) => {
      if (disposed || contextLost) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now * 0.001;

      dampedPointerX = THREE.MathUtils.damp(dampedPointerX, pointerX, 4, dt);
      dampedPointerY = THREE.MathUtils.damp(dampedPointerY, pointerY, 4, dt);
      dampedScrollY = THREE.MathUtils.damp(dampedScrollY, window.scrollY, 6, dt);

      camera.position.x = dampedPointerX * 0.5;
      camera.position.y = -dampedPointerY * 0.35;
      camera.lookAt(0, 0, -2);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduced) {
          n.group.rotation.x += n.rotSpeedX * dt;
          n.group.rotation.y += n.rotSpeedY * dt;
          n.group.rotation.z += n.rotSpeedZ * dt;
        }
        const scrollDrift = dampedScrollY * n.scrollSpeed;
        const bobY = reduced ? 0 : Math.sin(elapsed * n.bobSpeedY + n.phaseY) * n.bobAmpY;
        const swayX = reduced
          ? 0
          : Math.cos(elapsed * n.swaySpeedX + n.phaseX) * n.swayAmpX +
            Math.sin(elapsed * 0.17 + n.phaseZ) * 0.25;
        const driftZ = reduced ? 0 : Math.sin(elapsed * n.breatheSpeedZ + n.phaseZ) * n.breatheAmpZ;

        n.group.position.x = n.baseX + swayX + dampedPointerX * n.parallaxFactorX;
        n.group.position.y = wrapY(n.baseY + scrollDrift, verticalSpan) + bobY;
        n.group.position.z = n.baseZ + driftZ;
      }

      renderer.render(scene, camera);

      if (!reduced) {
        scheduleNext();
      }
    };

    const scheduleNext = () => {
      if (disposed || contextLost || reduced) return;
      if (software) {
        timerId = window.setTimeout(() => {
          rafId = requestAnimationFrame(tick);
        }, 50);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick(performance.now());

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      nodes.forEach((n) => {
        disposeThreeGroup(n.group);
        scene.remove(n.group);
      });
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
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden opacity-95"
    />
  );
}
