import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LAYER_OFFSETS } from './meshClassifier';

/**
 * High-craft procedural Nike Shox R4 representation used automatically
 * if /public/nike-shox-r4.glb is not yet present on disk.
 * Shares the exact same 4-layer exploded view mechanics as the GLB model.
 */
export default function FallbackShoxModel({ exploded }) {
  const upperRef = useRef();
  const plateRef = useRef();
  const columnsRef = useRef();
  const outsoleRef = useRef();

  const materials = useMemo(() => {
    return {
      metallicSilver: new THREE.MeshStandardMaterial({
        color: '#D4D4D8',
        metalness: 0.88,
        roughness: 0.22,
      }),
      obsidianBlack: new THREE.MeshStandardMaterial({
        color: '#121216',
        metalness: 0.25,
        roughness: 0.55,
      }),
      maxOrange: new THREE.MeshStandardMaterial({
        color: '#FF5500',
        emissive: '#FF4400',
        emissiveIntensity: 0.45,
        metalness: 0.35,
        roughness: 0.25,
      }),
      pebaxPlate: new THREE.MeshStandardMaterial({
        color: '#27272A',
        metalness: 0.65,
        roughness: 0.3,
      }),
      rubberOutsole: new THREE.MeshStandardMaterial({
        color: '#09090B',
        metalness: 0.1,
        roughness: 0.85,
      }),
    };
  }, []);

  useFrame((_, delta) => {
    const speed = Math.min(delta * 5.5, 1);
    const layers = [
      { ref: upperRef, offset: LAYER_OFFSETS.upper, base: 0.12 },
      { ref: plateRef, offset: LAYER_OFFSETS.plate, base: -0.1 },
      { ref: columnsRef, offset: LAYER_OFFSETS.columns, base: -0.26 },
      { ref: outsoleRef, offset: LAYER_OFFSETS.outsole, base: -0.44 },
    ];

    layers.forEach(({ ref, offset, base }) => {
      if (!ref.current) return;
      const targetY = base + (exploded ? offset : 0);
      ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, speed);
    });
  });

  const columnPositions = [
    [0.52, 0, -0.16],
    [0.52, 0, 0.16],
    [0.82, 0, -0.14],
    [0.82, 0, 0.14],
  ];

  return (
    <group rotation={[0, -0.2, 0]}>
      {/* LAYER 1: Molded Metallic Silver & Black Upper */}
      <group ref={upperRef} position={[0, 0.12, 0]}>
        {/* Main aerodynamic chassis */}
        <mesh material={materials.metallicSilver} castShadow receiveShadow position={[0.05, 0.08, 0]} scale={[1.25, 0.44, 0.52]}>
          <sphereGeometry args={[0.85, 32, 24]} />
        </mesh>
        {/* Forefoot Black Toe Cap */}
        <mesh material={materials.obsidianBlack} castShadow position={[-0.78, -0.02, 0]} scale={[0.72, 0.28, 0.46]}>
          <sphereGeometry args={[0.75, 28, 20]} />
        </mesh>
        {/* Collar / Tongue */}
        <mesh material={materials.obsidianBlack} castShadow position={[0.45, 0.34, 0]} rotation={[0, 0, -0.22]} scale={[0.52, 0.36, 0.42]}>
          <cylinderGeometry args={[0.68, 0.78, 0.9, 24]} />
        </mesh>
        {/* Signature R4 Side Ribs (Metallic Silver) */}
        {[-0.25, -0.05, 0.15, 0.35].map((x, idx) => (
          <mesh
            key={idx}
            material={materials.metallicSilver}
            position={[x, 0.08, 0]}
            rotation={[0, 0, -0.35]}
          >
            <boxGeometry args={[0.06, 0.38, 0.88]} />
          </mesh>
        ))}
        {/* Max Orange Swoosh Accent */}
        <mesh material={materials.maxOrange} position={[0.12, 0.08, 0.43]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.48, 0.06, 0.03]} />
        </mesh>
        <mesh material={materials.maxOrange} position={[0.12, 0.08, -0.43]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.48, 0.06, 0.03]} />
        </mesh>
      </group>

      {/* LAYER 2: Pebax Stabilizer Plate */}
      <group ref={plateRef} position={[0, -0.1, 0]}>
        <mesh material={materials.pebaxPlate} castShadow position={[0.12, 0, 0]}>
          <boxGeometry args={[1.92, 0.07, 0.78]} />
        </mesh>
        <mesh material={materials.metallicSilver} position={[0.65, 0.02, 0]}>
          <boxGeometry args={[0.72, 0.06, 0.82]} />
        </mesh>
      </group>

      {/* LAYER 3: 4 Max Orange Shox Propulsion Columns */}
      <group ref={columnsRef} position={[0, -0.26, 0]}>
        {columnPositions.map((pos, idx) => (
          <group key={idx} position={pos}>
            <mesh material={materials.maxOrange} castShadow>
              <cylinderGeometry args={[0.11, 0.12, 0.28, 24]} />
            </mesh>
            {/* Central compression ring */}
            <mesh material={materials.obsidianBlack}>
              <torusGeometry args={[0.115, 0.016, 12, 24]} />
            </mesh>
          </group>
        ))}
        {/* Forefoot Phylon Wedge */}
        <mesh material={materials.obsidianBlack} position={[-0.48, 0.02, 0]}>
          <boxGeometry args={[0.92, 0.14, 0.72]} />
        </mesh>
      </group>

      {/* LAYER 4: Modified Waffle Rubber Outsole */}
      <group ref={outsoleRef} position={[0, -0.44, 0]}>
        <mesh material={materials.rubberOutsole} receiveShadow position={[0.04, 0, 0]}>
          <boxGeometry args={[2.08, 0.07, 0.82]} />
        </mesh>
        {/* Heel Orange Pod */}
        <mesh material={materials.maxOrange} position={[0.68, -0.02, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.05, 24]} />
        </mesh>
      </group>
    </group>
  );
}
