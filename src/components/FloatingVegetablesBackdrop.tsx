import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface FloatingVegetablesBackdropProps {
  scrollProgress: number;
  mouseTilt: { x: number; y: number };
  isSoftwareGl: boolean;
}

type VegKind = 'tomato' | 'pepperRed' | 'pepperGold' | 'chilli' | 'onion' | 'leaf';

interface VegInstanceSpec {
  kind: VegKind;
  basePos: [number, number, number];
  rot: [number, number, number];
  scale: number;
  speed: number;
  phase: number;
  driftAmp: number;
}

function StudioLights({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;

    return () => {
      scene.environment = null;
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return (
    <>
      <fogExp2 attach="fog" args={['#090807', 0.095]} />
      <hemisphereLight args={['#a9b8cc', '#22150c', 0.5]} />
      <directionalLight
        position={[5, 6, 4]}
        intensity={2.1}
        color="#ffdcb0"
        castShadow={false}
      />
      <directionalLight
        position={[-5, -2, 3]}
        intensity={1.1}
        color="#d88246"
      />
      {!isSoftwareGl && (
        <pointLight position={[0, 1.5, -2.5]} intensity={1.4} distance={12} color="#c9a461" />
      )}
    </>
  );
}

function FloatingVegCluster({
  scrollProgress,
  mouseTilt,
  isSoftwareGl,
}: FloatingVegetablesBackdropProps) {
  const clusterRef = useRef<THREE.Group>(null);
  const itemRefs = useRef<(THREE.Group | null)[]>([]);

  const geometries = useMemo(() => {
    // 1. Oblate Heirloom Tomato body (LatheGeometry)
    const tomatoProfile = [
      new THREE.Vector2(0.0, -0.26),
      new THREE.Vector2(0.18, -0.25),
      new THREE.Vector2(0.32, -0.14),
      new THREE.Vector2(0.35, 0.02),
      new THREE.Vector2(0.3, 0.19),
      new THREE.Vector2(0.14, 0.25),
      new THREE.Vector2(0.0, 0.21),
    ];
    const tomatoGeo = new THREE.LatheGeometry(tomatoProfile, 28);

    // Tomato star calyx stem
    const calyxGeo = new THREE.ConeGeometry(0.03, 0.14, 5);

    // 2. Bell Pepper lobed body (LatheGeometry + 4-lobe organic modulation)
    const pepperProfile = [
      new THREE.Vector2(0.0, -0.34),
      new THREE.Vector2(0.17, -0.32),
      new THREE.Vector2(0.28, -0.18),
      new THREE.Vector2(0.31, 0.05),
      new THREE.Vector2(0.29, 0.24),
      new THREE.Vector2(0.18, 0.31),
      new THREE.Vector2(0.0, 0.24),
    ];
    const pepperGeo = new THREE.LatheGeometry(pepperProfile, 32);
    const pPos = pepperGeo.attributes.position;
    for (let i = 0; i < pPos.count; i++) {
      const x = pPos.getX(i);
      const y = pPos.getY(i);
      const z = pPos.getZ(i);
      const angle = Math.atan2(z, x);
      const lobe = 1 + 0.11 * Math.cos(angle * 4);
      pPos.setXYZ(i, x * lobe, y, z * lobe);
    }
    pepperGeo.computeVertexNormals();

    // Bell pepper curved stem
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.23, 0),
      new THREE.Vector3(0.02, 0.36, 0.02),
      new THREE.Vector3(0.08, 0.43, 0.04),
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 10, 0.032, 8, false);

    // 3. Curved Green Chilli pod (tapered CatmullRom Tube)
    const chilliCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.26, 0),
      new THREE.Vector3(0.05, 0.08, 0.02),
      new THREE.Vector3(0.04, -0.12, -0.02),
      new THREE.Vector3(-0.04, -0.28, -0.05),
    ]);
    const chilliGeo = new THREE.TubeGeometry(chilliCurve, 16, 0.042, 10, false);
    const cPos = chilliGeo.attributes.position;
    for (let i = 0; i < cPos.count; i++) {
      const y = cPos.getY(i);
      const t = THREE.MathUtils.clamp((0.26 - y) / 0.54, 0, 1);
      const taper = 1 - t * 0.78;
      cPos.setX(i, cPos.getX(i) * (0.4 + taper * 0.6));
      cPos.setZ(i, cPos.getZ(i) * (0.4 + taper * 0.6));
    }
    chilliGeo.computeVertexNormals();

    // 4. Red Onion / Shallot teardrop bulb
    const onionProfile = [
      new THREE.Vector2(0.0, -0.24),
      new THREE.Vector2(0.2, -0.21),
      new THREE.Vector2(0.29, -0.06),
      new THREE.Vector2(0.22, 0.14),
      new THREE.Vector2(0.07, 0.29),
      new THREE.Vector2(0.02, 0.36),
      new THREE.Vector2(0.0, 0.37),
    ];
    const onionGeo = new THREE.LatheGeometry(onionProfile, 28);

    // 5. Coriander / Herb leaf blade
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.bezierCurveTo(0.09, 0.06, 0.12, 0.18, 0, 0.26);
    leafShape.bezierCurveTo(-0.12, 0.18, -0.09, 0.06, 0, 0);
    const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
      depth: 0.01,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2,
    });
    leafGeo.center();

    return { tomatoGeo, calyxGeo, pepperGeo, stemGeo, chilliGeo, onionGeo, leafGeo };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const materials = useMemo(() => {
    const tomato = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#a32018'),
      roughness: 0.24,
      metalness: 0.02,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    });
    const pepperRed = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#b62b1c'),
      roughness: 0.2,
      metalness: 0.02,
      clearcoat: 0.75,
      clearcoatRoughness: 0.18,
    });
    const pepperGold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#d48b1d'),
      roughness: 0.22,
      metalness: 0.02,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
    });
    const chilli = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#285d26'),
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.5,
    });
    const onion = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#6a283d'),
      roughness: 0.42,
      metalness: 0.04,
      sheen: 0.6,
      sheenColor: new THREE.Color('#b87d8f'),
    });
    const stemGreen = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3e6126'),
      roughness: 0.72,
      metalness: 0.02,
    });
    const herbLeaf = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#356d33'),
      roughness: 0.55,
      metalness: 0.02,
    });

    return { tomato, pepperRed, pepperGold, chilli, onion, stemGreen, herbLeaf };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  const specs = useMemo<VegInstanceSpec[]>(
    () => [
      { kind: 'pepperRed', basePos: [-4.1, 1.45, -1.8], rot: [0.4, 0.3, -0.35], scale: 1.05, speed: 0.45, phase: 0.2, driftAmp: 0.18 },
      { kind: 'tomato', basePos: [4.2, 1.5, -2.2], rot: [-0.3, 0.7, 0.2], scale: 1.1, speed: 0.38, phase: 1.1, driftAmp: 0.16 },
      { kind: 'pepperGold', basePos: [-3.8, -1.45, -1.6], rot: [0.5, -0.4, 0.3], scale: 0.95, speed: 0.42, phase: 2.3, driftAmp: 0.17 },
      { kind: 'onion', basePos: [3.9, -1.35, -1.5], rot: [0.3, 0.2, -0.4], scale: 1.05, speed: 0.36, phase: 3.1, driftAmp: 0.16 },
      { kind: 'chilli', basePos: [-2.1, 2.05, -2.8], rot: [0.6, 0.2, 0.9], scale: 1.15, speed: 0.52, phase: 1.7, driftAmp: 0.2 },
      { kind: 'chilli', basePos: [2.35, -1.95, -2.5], rot: [-0.4, 0.8, -0.7], scale: 1.1, speed: 0.48, phase: 4.0, driftAmp: 0.19 },
      { kind: 'tomato', basePos: [-1.6, -2.1, -3.4], rot: [0.2, -0.5, 0.4], scale: 0.88, speed: 0.35, phase: 2.8, driftAmp: 0.15 },
      { kind: 'onion', basePos: [1.8, 2.15, -3.6], rot: [-0.25, 0.6, 0.35], scale: 0.9, speed: 0.4, phase: 0.8, driftAmp: 0.14 },
      { kind: 'leaf', basePos: [-2.85, 0.2, -1.2], rot: [0.5, 0.4, 0.6], scale: 1.4, speed: 0.65, phase: 1.5, driftAmp: 0.22 },
      { kind: 'leaf', basePos: [2.95, 0.35, -1.4], rot: [-0.4, 0.9, -0.5], scale: 1.35, speed: 0.6, phase: 3.4, driftAmp: 0.22 },
      { kind: 'leaf', basePos: [0.4, 2.2, -2.2], rot: [0.7, -0.3, 0.2], scale: 1.25, speed: 0.55, phase: 5.1, driftAmp: 0.2 },
      { kind: 'leaf', basePos: [-0.5, -2.15, -2.0], rot: [-0.6, 0.2, 0.8], scale: 1.3, speed: 0.58, phase: 2.2, driftAmp: 0.2 },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (clusterRef.current) {
      const targetRotY = (mouseTilt.x * 0.015) + (scrollProgress - 0.5) * 0.25;
      const targetRotX = mouseTilt.y * 0.012;
      clusterRef.current.rotation.y = THREE.MathUtils.damp(
        clusterRef.current.rotation.y,
        targetRotY,
        4,
        dt
      );
      clusterRef.current.rotation.x = THREE.MathUtils.damp(
        clusterRef.current.rotation.x,
        targetRotX,
        4,
        dt
      );
    }

    if (isSoftwareGl) return;

    itemRefs.current.forEach((group, idx) => {
      const spec = specs[idx];
      if (!group || !spec) return;
      const scrollOffset = (scrollProgress - 0.5) * (idx % 2 === 0 ? 1.1 : -0.9);
      group.position.y =
        spec.basePos[1] + Math.sin(t * spec.speed + spec.phase) * spec.driftAmp + scrollOffset;
      group.rotation.x = spec.rot[0] + Math.sin(t * 0.32 + spec.phase) * 0.14;
      group.rotation.y = spec.rot[1] + t * 0.16 * (idx % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group ref={clusterRef}>
      {specs.map((spec, idx) => (
        <group
          key={idx}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          position={spec.basePos}
          rotation={spec.rot}
          scale={spec.scale}
        >
          {spec.kind === 'tomato' && (
            <>
              <mesh geometry={geometries.tomatoGeo} material={materials.tomato} />
              {[0, 1, 2, 3, 4].map((arm) => {
                const a = (arm / 5) * Math.PI * 2;
                return (
                  <mesh
                    key={arm}
                    geometry={geometries.calyxGeo}
                    material={materials.stemGreen}
                    position={[Math.cos(a) * 0.05, 0.24, Math.sin(a) * 0.05]}
                    rotation={[Math.PI / 2.4, 0, -a + Math.PI / 2]}
                  />
                );
              })}
            </>
          )}

          {(spec.kind === 'pepperRed' || spec.kind === 'pepperGold') && (
            <>
              <mesh
                geometry={geometries.pepperGeo}
                material={spec.kind === 'pepperRed' ? materials.pepperRed : materials.pepperGold}
              />
              <mesh geometry={geometries.stemGeo} material={materials.stemGreen} />
            </>
          )}

          {spec.kind === 'chilli' && (
            <>
              <mesh geometry={geometries.chilliGeo} material={materials.chilli} />
              <mesh
                geometry={geometries.calyxGeo}
                material={materials.stemGreen}
                position={[0, 0.29, 0]}
                scale={0.7}
              />
            </>
          )}

          {spec.kind === 'onion' && (
            <mesh geometry={geometries.onionGeo} material={materials.onion} />
          )}

          {spec.kind === 'leaf' && (
            <mesh geometry={geometries.leafGeo} material={materials.herbLeaf} />
          )}
        </group>
      ))}
    </group>
  );
}

export default function FloatingVegetablesBackdrop({
  scrollProgress,
  mouseTilt,
  isSoftwareGl,
}: FloatingVegetablesBackdropProps) {
  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 30 }}
      gl={{
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
      }}
      className="h-full w-full pointer-events-none"
    >
      <StudioLights isSoftwareGl={isSoftwareGl} />
      <FloatingVegCluster
        scrollProgress={scrollProgress}
        mouseTilt={mouseTilt}
        isSoftwareGl={isSoftwareGl}
      />
    </Canvas>
  );
}
