import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { FloatingIngredientKey } from '../../data/ingredients';
import {
  createIngredientFactory,
  disposeThreeGroup,
  isSoftwareWebGL,
} from '../../lib/three/chaiIngredientModels';
import { prefersReducedMotion } from '../../lib/gsap';

interface SpiceParticle {
  group: THREE.Group;
  key: FloatingIngredientKey;
  baseX: number;
  baseY: number;
  baseZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  spinBoost: number;
  repelX: number;
  repelY: number;
  phaseX: number;
  phaseY: number;
  phaseZ: number;
  bobAmp: number;
  swayAmp: number;
  speedMul: number;
}

interface FloatingSpiceFieldProps {
  variant: 'hero' | 'story';
  scrollProgressRef?: React.RefObject<number>;
}

const HERO_SPICES: { key: FloatingIngredientKey; x: number; y: number; z: number; scale: number }[] = [
  // Cardamom pods
  { key: 'green-cardamom', x: 5.2, y: 2.3, z: 0.4, scale: 0.62 },
  { key: 'green-cardamom', x: -4.8, y: -2.4, z: -1.1, scale: 0.54 },
  { key: 'green-cardamom', x: 2.1, y: -2.8, z: 0.9, scale: 0.5 },
  // Rolled cinnamon quills
  { key: 'cinnamon', x: 5.9, y: -1.5, z: -0.6, scale: 0.72 },
  { key: 'cinnamon', x: -5.6, y: 2.6, z: -2.2, scale: 0.64 },
  // Whole cloves
  { key: 'cloves', x: 3.4, y: 2.8, z: 1.2, scale: 0.56 },
  { key: 'cloves', x: -2.6, y: 3.0, z: -1.6, scale: 0.48 },
  { key: 'cloves', x: 6.4, y: 0.5, z: -2.0, scale: 0.52 },
  // Fresh ginger rhizomes & slices
  { key: 'fresh-ginger', x: 4.5, y: -2.9, z: -0.2, scale: 0.68 },
  { key: 'fresh-ginger', x: -6.1, y: -0.4, z: -2.6, scale: 0.58 },
];

const STORY_SPICES: { key: FloatingIngredientKey; x: number; y: number; z: number; scale: number }[] = [
  // Cardamom
  { key: 'green-cardamom', x: -5.4, y: 2.2, z: 0.5, scale: 0.66 },
  { key: 'green-cardamom', x: 5.5, y: -2.1, z: -0.4, scale: 0.6 },
  { key: 'green-cardamom', x: 0.6, y: 2.9, z: -1.8, scale: 0.52 },
  // Cinnamon
  { key: 'cinnamon', x: 5.8, y: 2.0, z: -0.8, scale: 0.78 },
  { key: 'cinnamon', x: -4.6, y: -2.7, z: -1.2, scale: 0.68 },
  // Cloves
  { key: 'cloves', x: -1.9, y: 2.6, z: 1.0, scale: 0.58 },
  { key: 'cloves', x: 3.4, y: -2.8, z: 0.8, scale: 0.54 },
  { key: 'cloves', x: -6.2, y: 0.2, z: -1.9, scale: 0.52 },
  // Ginger
  { key: 'fresh-ginger', x: 6.1, y: -0.1, z: -1.4, scale: 0.72 },
  { key: 'fresh-ginger', x: -2.9, y: -2.5, z: 0.4, scale: 0.64 },
];

/**
 * Interactive Three.js spice scene floating sculpted cardamom, cinnamon, cloves,
 * and fresh ginger inside the Hero and Brand Story sections, lit strictly in
 * CHAI's champagne gold (#D6AE70) and warm amber (#B87935) palette.
 */
export function FloatingSpiceField({ variant, scrollProgressRef }: FloatingSpiceFieldProps) {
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

    const initW = Math.max(300, container.clientWidth || window.innerWidth);
    const initH = Math.max(300, container.clientHeight || window.innerHeight);

    renderer.setPixelRatio(software ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 45);
    camera.position.set(0, 0, 10.5);

    // Champagne gold (#D6AE70) & warm amber (#B87935) ambient + directional lighting
    const ambientGold = new THREE.AmbientLight(0xd6ae70, 0.42);
    scene.add(ambientGold);

    const hemiLight = new THREE.HemisphereLight(0xd6ae70, 0x21140f, 0.85);
    scene.add(hemiLight);

    const warmAmberKey = new THREE.DirectionalLight(0xf6c778, 2.25);
    warmAmberKey.position.set(5.5, 6.5, 7.5);
    scene.add(warmAmberKey);

    const champagneRim = new THREE.DirectionalLight(0xd6ae70, 2.1);
    champagneRim.position.set(-6.0, -4.0, -5.5);
    scene.add(champagneRim);

    const copperFill = new THREE.DirectionalLight(0xb87935, 1.35);
    copperFill.position.set(-4.5, 3.0, 4.0);
    scene.add(copperFill);

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    const factory = createIngredientFactory(maxAniso);

    const layout = variant === 'hero' ? HERO_SPICES : STORY_SPICES;
    const particles: SpiceParticle[] = layout.map((cfg, i) => {
      const group = factory.build(cfg.key, cfg.scale);
      group.position.set(cfg.x, cfg.y, cfg.z);
      group.rotation.set(i * 0.85, i * 1.4, i * 0.55);
      scene.add(group);

      return {
        group,
        key: cfg.key,
        baseX: cfg.x,
        baseY: cfg.y,
        baseZ: cfg.z,
        rotSpeedX: (0.14 + (i % 3) * 0.06) * (i % 2 === 0 ? 1 : -1),
        rotSpeedY: (0.2 + (i % 4) * 0.05) * (i % 3 === 0 ? -1 : 1),
        rotSpeedZ: 0.09 * (i % 2 === 0 ? -1 : 1),
        spinBoost: 0,
        repelX: 0,
        repelY: 0,
        phaseX: i * 1.15,
        phaseY: i * 1.72,
        phaseZ: i * 0.94,
        bobAmp: 0.22 + (i % 3) * 0.09,
        swayAmp: 0.24 + (i % 4) * 0.08,
        speedMul: 0.45 + (i % 3) * 0.15,
      };
    });

    // Pre-allocated math objects for zero-GC pointer proximity & raycast interaction
    const pointerNdc = new THREE.Vector2(99, 99);
    const dampedNdc = new THREE.Vector2(0, 0);
    const cursorWorld = new THREE.Vector3(99, 99, 0);
    const rayDir = new THREE.Vector3();
    let pointerInside = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = container.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointerInside = true;
        pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      } else {
        pointerInside = false;
      }
    };

    let rafId = 0;
    let timerId = 0;
    let contextLost = false;
    let disposed = false;

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed || contextLost) return;
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, Math.round(entry.contentRect.width));
      const h = Math.max(240, Math.round(entry.contentRect.height));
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

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    let lastTime = performance.now();
    let dampedScroll = scrollProgressRef?.current ?? 0;

    const tick = (now: number) => {
      if (disposed || contextLost) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now * 0.001;

      const targetX = pointerInside ? pointerNdc.x : 0;
      const targetY = pointerInside ? pointerNdc.y : 0;
      dampedNdc.x = THREE.MathUtils.damp(dampedNdc.x, targetX, 4.5, dt);
      dampedNdc.y = THREE.MathUtils.damp(dampedNdc.y, targetY, 4.5, dt);

      const scrollProg = scrollProgressRef ? scrollProgressRef.current : 0;
      dampedScroll = THREE.MathUtils.damp(dampedScroll, scrollProg, 5, dt);

      camera.position.x = dampedNdc.x * 0.42;
      camera.position.y = dampedNdc.y * 0.3;
      camera.lookAt(0, 0, 0);

      // Project pointer ray onto z = 0 plane for tactile botanical repulsion + spin impulse
      if (pointerInside) {
        rayDir.set(pointerNdc.x, pointerNdc.y, 0.5).unproject(camera).sub(camera.position).normalize();
        const dist = -camera.position.z / (rayDir.z || -1);
        cursorWorld.copy(camera.position).addScaledVector(rayDir, dist);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        let targetRepelX = 0;
        let targetRepelY = 0;
        let targetSpin = 0;

        if (pointerInside && !reduced) {
          const dx = p.group.position.x - cursorWorld.x;
          const dy = p.group.position.y - cursorWorld.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 6.25 && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const strength = (1 - dist / 2.5) * 0.95;
            targetRepelX = (dx / dist) * strength;
            targetRepelY = (dy / dist) * strength;
            targetSpin = strength * 2.8;
          }
        }

        p.repelX = THREE.MathUtils.damp(p.repelX, targetRepelX, 6, dt);
        p.repelY = THREE.MathUtils.damp(p.repelY, targetRepelY, 6, dt);
        p.spinBoost = THREE.MathUtils.damp(p.spinBoost, targetSpin, 5, dt);

        if (!reduced) {
          const rotMul = 1 + p.spinBoost;
          p.group.rotation.x += p.rotSpeedX * rotMul * dt;
          p.group.rotation.y += p.rotSpeedY * rotMul * dt;
          p.group.rotation.z += p.rotSpeedZ * dt;
        }

        const swayX = reduced ? 0 : Math.cos(elapsed * p.speedMul + p.phaseX) * p.swayAmp;
        const bobY = reduced ? 0 : Math.sin(elapsed * p.speedMul + p.phaseY) * p.bobAmp;
        const driftZ = reduced ? 0 : Math.sin(elapsed * 0.35 + p.phaseZ) * 0.25;

        // Subtle orbital depth sweep synchronized with hero scroll progress
        const scrollShiftY = variant === 'hero' ? Math.sin(dampedScroll * Math.PI * 2 + p.phaseY) * 0.45 : 0;

        p.group.position.x = p.baseX + swayX + p.repelX;
        p.group.position.y = p.baseY + bobY + p.repelY + scrollShiftY;
        p.group.position.z = p.baseZ + driftZ;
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
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      particles.forEach((p) => {
        disposeThreeGroup(p.group);
        scene.remove(p.group);
      });
      factory.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [scrollProgressRef, variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
