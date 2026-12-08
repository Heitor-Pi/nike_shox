import React, { Component, Suspense, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { EXPLODED_HOTSPOTS } from '../../data/productData';
import { LAYER_OFFSETS, prepareAndClassifyShoxScene } from './meshClassifier';
import FallbackShoxModel from './FallbackShoxModel';

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    if (this.props.onError) {
      this.props.onError();
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GLTFShoxInner({ exploded, onLoaded }) {
  const { scene } = useGLTF('/nike-shox-r4.glb');

  const { root, meshes } = useMemo(() => {
    return prepareAndClassifyShoxScene(scene);
  }, [scene]);

  useEffect(() => {
    if (onLoaded) onLoaded();
  }, [onLoaded]);

  useFrame((_, delta) => {
    const speed = Math.min(delta * 5.5, 1);
    for (let i = 0; i < meshes.length; i++) {
      const mesh = meshes[i];
      const { baseY = 0, layer = 'upper', worldScaleY = 1 } = mesh.userData;
      const offsetWorld = exploded ? (LAYER_OFFSETS[layer] ?? 0) : 0;
      const targetY = baseY + offsetWorld / worldScaleY;
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, speed);
    }
  });

  return <primitive object={root} />;
}

function ExplodedHotspots({ visible }) {
  if (!visible) return null;

  return (
    <group>
      {EXPLODED_HOTSPOTS.map((spot) => (
        <Html
          key={spot.id}
          position={spot.position}
          center
          distanceFactor={5.2}
          zIndexRange={[30, 0]}
        >
          <div className="pointer-events-none select-none w-56 transition-all duration-300 animate-fadeIn">
            <div className="flex items-center gap-2 mb-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5500] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF5500]" />
              </span>
              <span className="h-[1px] w-6 bg-gradient-to-r from-[#FF5500] to-transparent" />
              <span className="font-mono text-[9px] tracking-[0.16em] text-[#FF5500] uppercase">
                {spot.tag}
              </span>
            </div>
            <div className="rounded-lg border border-zinc-200/15 bg-[#09090B]/80 backdrop-blur-md p-2.5 shadow-2xl">
              <p className="font-display text-xs font-semibold text-zinc-100 leading-tight">
                {spot.title}
              </p>
              <p className="mt-1 text-[10px] leading-snug text-zinc-400">
                {spot.description}
              </p>
            </div>
          </div>
        </Html>
      ))}
    </group>
  );
}

export default function ShoxModel({
  exploded,
  showHotspots,
  interactiveHover,
  onHoverChange,
  onFallbackActive,
}) {
  return (
    <group
      onPointerOver={(e) => {
        if (!interactiveHover) return;
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHoverChange?.(true);
      }}
      onPointerOut={(e) => {
        if (!interactiveHover) return;
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onHoverChange?.(false);
      }}
    >
      <ModelErrorBoundary
        onError={() => onFallbackActive?.(true)}
        fallback={<FallbackShoxModel exploded={exploded} />}
      >
        <Suspense fallback={<FallbackShoxModel exploded={exploded} />}>
          <GLTFShoxInner
            exploded={exploded}
            onLoaded={() => onFallbackActive?.(false)}
          />
        </Suspense>
      </ModelErrorBoundary>

      <ExplodedHotspots visible={exploded && showHotspots} />
    </group>
  );
}
