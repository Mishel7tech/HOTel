import { Suspense, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Culinary3DSceneProps {
  glbModelUrl: string;
  autoRotate: boolean;
  isSoftwareGl: boolean;
}

function StudioEnvironment({ isSoftwareGl }: { isSoftwareGl: boolean }) {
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
      <hemisphereLight args={['#c8d4e3', '#2b1b10', 0.6]} />
      <directionalLight
        position={[4.5, 6.2, 4.2]}
        intensity={2.2}
        color="#ffdfb3"
        castShadow={!isSoftwareGl}
      />
      <directionalLight position={[-4, 2.5, -3.5]} intensity={1.1} color="#f5b878" />
    </>
  );
}

function LoadedGlbModel({ url }: { url: string }) {
  const gltf = useGLTF(url);
  return <primitive object={gltf.scene} />;
}

export default function Culinary3DScene({
  glbModelUrl,
  autoRotate,
  isSoftwareGl,
}: Culinary3DSceneProps) {
  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 1.85]}
      shadows={!isSoftwareGl}
      camera={{ position: [0, 1.4, 3.6], fov: 38, near: 0.1, far: 40 }}
      gl={{
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      className="h-full w-full touch-pan-y"
    >
      <color attach="background" args={['#090807']} />
      <StudioEnvironment isSoftwareGl={isSoftwareGl} />
      <Suspense fallback={null}>
        <LoadedGlbModel url={glbModelUrl} />
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={autoRotate && !isSoftwareGl}
        autoRotateSpeed={1.2}
        enableDamping={!isSoftwareGl}
      />
    </Canvas>
  );
}
