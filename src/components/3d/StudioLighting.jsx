import React from 'react';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

/**
 * Studio Flagship lighting rig designed to accentuate Metallic Silver
 * specular highlights and Max Orange neon rim contrast on obsidian #09090B.
 */
export default function StudioLighting({ mode = 'studio' }) {
  const isCyber = mode === 'cyber';
  const isInfrared = mode === 'infrared';

  return (
    <>
      <ambientLight intensity={isCyber ? 0.3 : 0.25} />

      {/* Primary Key SpotLight */}
      <spotLight
        position={[4, 6, 4]}
        angle={0.42}
        penumbra={0.85}
        intensity={isInfrared ? 90 : 120}
        color={isInfrared ? '#FFD4B8' : '#FFFFFF'}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Max Orange Rim Light from behind/heel to ignite the 4 columns */}
      <spotLight
        position={[-4.5, 2.5, -3.5]}
        angle={0.55}
        penumbra={1}
        intensity={isInfrared ? 160 : isCyber ? 70 : 115}
        color={isCyber ? '#A1A1AA' : '#FF5500'}
      />

      {/* Cool Metallic Silver Rim Light */}
      <directionalLight
        position={[-3, 4, 3]}
        intensity={isCyber ? 2.4 : 1.5}
        color="#E4E4E7"
      />

      {/* Under-sole Orange Uplight */}
      <pointLight
        position={[0.7, -1.6, 0.4]}
        intensity={isInfrared ? 8 : 4.5}
        distance={5}
        color="#FF5500"
      />

      {/* Procedural Studio HDRI Environment (no external network fetch needed) */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={3.5}
            color="#FFFFFF"
            scale={[10, 4, 1]}
            position={[0, 5, -4]}
          />
          <Lightformer
            form="rect"
            intensity={isInfrared ? 4 : 2.2}
            color="#FF5500"
            scale={[6, 2, 1]}
            position={[-4, 1, -3]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={2}
            color="#D4D4D8"
            scale={4}
            position={[4, 2, 3]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      <ContactShadows
        position={[0, -1.05, 0]}
        opacity={0.65}
        scale={7}
        blur={2.4}
        far={2.8}
        color="#000000"
      />
    </>
  );
}
