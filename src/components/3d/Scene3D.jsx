import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ShoxModel from './ShoxModel';
import StudioLighting from './StudioLighting';

/**
 * Smoothly interpolates camera position and model rotation based on
 * the GSAP ScrollTrigger-driven progress ref (0.0 -> 1.0).
 */
function ChoreographyRig({
  scrollStateRef,
  exploded,
  showHotspots,
  interactiveHover,
  onHoverChange,
  onFallbackActive,
  allowOrbit,
}) {
  const modelGroupRef = useRef();
  const { camera } = useThree();

  const targetCamPos = useRef(new THREE.Vector3(0.2, 0.35, 3.8));
  const targetLookAt = useRef(new THREE.Vector3(0, -0.05, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, -0.05, 0));

  useEffect(() => {
    camera.position.set(0.2, 0.35, 3.8);
    camera.lookAt(0, -0.05, 0);
  }, [camera]);

  useFrame((state, delta) => {
    const progress = scrollStateRef.current?.progress ?? 0;
    const speed = Math.min(delta * 4.5, 1);

    // Keyframed choreography across scroll progress (0 -> 1)
    let camX = 0.2;
    let camY = 0.35;
    let camZ = 3.8;
    let lookX = 0;
    let lookY = -0.05;
    let rotY = -0.25;
    let rotX = 0.04;
    let rotZ = 0.0;

    if (progress <= 0.25) {
      // 0% - 25% (Hero): Dramatic lateral profile
      const t = progress / 0.25;
      camX = THREE.MathUtils.lerp(0.25, 0.9, t);
      camY = THREE.MathUtils.lerp(0.32, 0.15, t);
      camZ = THREE.MathUtils.lerp(3.7, 3.2, t);
      rotY = THREE.MathUtils.lerp(-0.22, 0.55, t);
      rotX = THREE.MathUtils.lerp(0.05, 0.08, t);
    } else if (progress <= 0.55) {
      // 25% - 55% (Zoom Técnico): Aggressive close-up on the 4 Max Orange rear columns
      const t = (progress - 0.25) / 0.3;
      camX = THREE.MathUtils.lerp(0.9, 1.35, t);
      camY = THREE.MathUtils.lerp(0.15, -0.22, t);
      camZ = THREE.MathUtils.lerp(3.2, 2.05, t);
      lookX = THREE.MathUtils.lerp(0, 0.52, t);
      lookY = THREE.MathUtils.lerp(-0.05, -0.22, t);
      rotY = THREE.MathUtils.lerp(0.55, 1.15, t);
      rotX = THREE.MathUtils.lerp(0.08, 0.02, t);
    } else if (progress <= 0.85) {
      // 55% - 85% (Raio-X Interativo): Isometric angle ready for deconstruction
      const t = (progress - 0.55) / 0.3;
      camX = THREE.MathUtils.lerp(1.35, 2.15, t);
      camY = THREE.MathUtils.lerp(-0.22, 1.05, t);
      camZ = THREE.MathUtils.lerp(2.05, 3.15, t);
      lookX = THREE.MathUtils.lerp(0.52, 0, t);
      lookY = THREE.MathUtils.lerp(-0.22, 0, t);
      rotY = THREE.MathUtils.lerp(1.15, 0.52, t);
      rotX = THREE.MathUtils.lerp(0.02, 0.14, t);
      rotZ = THREE.MathUtils.lerp(0, -0.05, t);
    } else {
      // 85% - 100% (Configurador & Compra): Clean 3/4 showcase angle
      const t = (progress - 0.85) / 0.15;
      camX = THREE.MathUtils.lerp(2.15, -0.55, t);
      camY = THREE.MathUtils.lerp(1.05, 0.42, t);
      camZ = THREE.MathUtils.lerp(3.15, 3.5, t);
      lookX = 0;
      lookY = -0.04;
      rotY = THREE.MathUtils.lerp(0.52, -0.35 + state.clock.elapsedTime * 0.08, t);
      rotX = THREE.MathUtils.lerp(0.14, 0.06, t);
      rotZ = 0;
    }

    if (!allowOrbit) {
      targetCamPos.current.set(camX, camY, camZ);
      targetLookAt.current.set(lookX, lookY, 0);
      camera.position.lerp(targetCamPos.current, speed);
      currentLookAt.current.lerp(targetLookAt.current, speed);
      camera.lookAt(currentLookAt.current);
    }

    if (modelGroupRef.current) {
      modelGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        modelGroupRef.current.rotation.y,
        rotY,
        speed
      );
      modelGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        modelGroupRef.current.rotation.x,
        rotX,
        speed
      );
      modelGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        modelGroupRef.current.rotation.z,
        rotZ,
        speed
      );
    }
  });

  return (
    <>
      <Float
        speed={exploded ? 0.8 : 1.6}
        rotationIntensity={exploded ? 0.04 : 0.12}
        floatIntensity={exploded ? 0.08 : 0.22}
      >
        <group ref={modelGroupRef}>
          <ShoxModel
            exploded={exploded}
            showHotspots={showHotspots}
            interactiveHover={interactiveHover}
            onHoverChange={onHoverChange}
            onFallbackActive={onFallbackActive}
          />
        </group>
      </Float>

      {allowOrbit && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.8}
        />
      )}
    </>
  );
}

export default function Scene3D({
  scrollStateRef,
  exploded,
  showHotspots,
  interactiveHover,
  onHoverChange,
  onFallbackActive,
  lightingMode,
  allowOrbit,
}) {
  return (
    <div
      className={`fixed inset-0 z-10 transition-opacity duration-500 ${
        interactiveHover || allowOrbit ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0.2, 0.35, 3.8], fov: 38, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <StudioLighting mode={lightingMode} />
        <ChoreographyRig
          scrollStateRef={scrollStateRef}
          exploded={exploded}
          showHotspots={showHotspots}
          interactiveHover={interactiveHover}
          onHoverChange={onHoverChange}
          onFallbackActive={onFallbackActive}
          allowOrbit={allowOrbit}
        />
      </Canvas>
    </div>
  );
}
