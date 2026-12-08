import React, { useEffect, useRef, useState } from 'react';
import { EXPLODED_HOTSPOTS } from '../../data/productData';

const SKETCHFAB_MODEL_UID = '0beeadabdb174cb6b1fd510c60c348c1';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function SketchfabScene({
  scrollStateRef,
  exploded,
  showHotspots,
  interactiveHover,
  onHoverChange,
  allowOrbit,
}) {
  const iframeRef = useRef(null);
  const apiRef = useRef(null);
  const baseCamRef = useRef(null);
  const movableNodesRef = useRef([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || !window.Sketchfab) return;

    const client = new window.Sketchfab('1.12.1', iframe);
    let cancelled = false;

    client.init(SKETCHFAB_MODEL_UID, {
      autostart: 1,
      preload: 1,
      transparent: 1,
      camera: 0,
      scrollwheel: 0,
      ui_infos: 0,
      ui_controls: 0,
      ui_stop: 0,
      ui_watermark: 0,
      ui_watermark_link: 0,
      ui_hint: 0,
      ui_ar: 0,
      ui_help: 0,
      ui_settings: 0,
      ui_vr: 0,
      ui_fullscreen: 0,
      ui_annotations: 0,
      dnt: 1,
      success: (api) => {
        if (cancelled) return;
        apiRef.current = api;
        api.start();

        api.addEventListener('viewerready', () => {
          if (cancelled) return;

          // Calibrate from the model's exact default Sketchfab camera (Sketchfab is Z-up)
          api.getCameraLookAt((err, camera) => {
            if (!err && camera) {
              const dx = camera.position[0] - camera.target[0];
              const dy = camera.position[1] - camera.target[1];
              const dz = camera.position[2] - camera.target[2];
              const dist = Math.hypot(dx, dy, dz) || 3.5;
              const initAzimuth = Math.atan2(dy, dx);
              const initElev = Math.asin(Math.max(-0.99, Math.min(0.99, dz / dist)));

              baseCamRef.current = {
                target: [...camera.target],
                dist,
                initAzimuth,
                initElev,
                currentPos: [...camera.position],
                currentTarget: [...camera.target],
              };
            }
          });

          // Inspect scene graph nodes for vertical (Z-axis) exploded view
          api.getNodeMap((err, nodes) => {
            if (err || !nodes) return;
            const list = Object.values(nodes);
            const transforms = list.filter(
              (n) =>
                n.type === 'MatrixTransform' &&
                n.name &&
                n.name !== 'RootNode' &&
                !n.name.toLowerCase().includes('root')
            );

            movableNodesRef.current = transforms.slice(0, 16).map((n, idx) => {
              const m = n.localMatrix || [];
              const basePos = [m[12] || 0, m[13] || 0, m[14] || 0];
              const name = (n.name || '').toLowerCase();
              let zOffset = 0;

              if (/sole|outsole|rubber|bottom/.test(name)) zOffset = -0.32;
              else if (/shox|column|spring|heel|orange/.test(name)) zOffset = -0.16;
              else if (/plate|midsole/.test(name)) zOffset = 0.12;
              else if (/upper|tongue|lace|swoosh/.test(name)) zOffset = 0.32;
              else {
                const spread = [-0.28, -0.12, 0.12, 0.28];
                zOffset = spread[idx % spread.length];
              }

              return {
                instanceID: n.instanceID,
                basePos,
                zOffset,
              };
            });
          });

          setIsReady(true);
        });
      },
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Scroll-driven Z-up camera choreography
  useEffect(() => {
    if (!isReady) return;
    let rafId;

    const tick = () => {
      const api = apiRef.current;
      const base = baseCamRef.current;

      if (api && base && !allowOrbit) {
        const p = scrollStateRef.current?.progress ?? 0;
        const [cx, cy, cz] = base.target;
        const r = base.dist;
        const a0 = base.initAzimuth;
        const e0 = base.initElev;

        // Orbit relative to the model's native Sketchfab default camera (a0, e0)
        let azimuth = a0;
        let elev = e0;
        let radiusScale = 1.08;
        let targetShiftX = 0;
        let targetShiftY = 0;
        let targetShiftZ = 0;

        if (p <= 0.25) {
          // 0% - 25% (Hero): Exact native 3/4 front-lateral angle (toe bottom-left, heel top-right)
          const t = p / 0.25;
          azimuth = lerp(a0, a0 + 0.35, t);
          elev = lerp(e0, Math.max(0.12, e0 - 0.08), t);
          radiusScale = lerp(1.08, 1.02, t);
        } else if (p <= 0.55) {
          // 25% - 55% (Zoom Técnico): Orbit around to close-up on the rear Shox columns
          const t = (p - 0.25) / 0.3;
          azimuth = lerp(a0 + 0.35, a0 + 1.25, t);
          elev = lerp(Math.max(0.12, e0 - 0.08), 0.08, t);
          radiusScale = lerp(1.02, 0.8, t);
          targetShiftZ = lerp(0, -r * 0.04, t);
        } else if (p <= 0.85) {
          // 55% - 85% (Raio-X Interativo): Isometric 3/4 view for layer separation
          const t = (p - 0.55) / 0.3;
          azimuth = lerp(a0 + 1.25, a0 + 0.3, t);
          elev = lerp(0.08, 0.36, t);
          radiusScale = lerp(0.8, 1.15, t);
          targetShiftZ = lerp(-r * 0.04, 0, t);
        } else {
          // 85% - 100% (Configurador & Compra): Return smoothly to classic 3/4 angle
          const t = (p - 0.85) / 0.15;
          azimuth = lerp(a0 + 0.3, a0, t);
          elev = lerp(0.36, e0, t);
          radiusScale = lerp(1.15, 1.08, t);
        }

        const dist = r * radiusScale;
        const desiredPos = [
          cx + Math.cos(azimuth) * Math.cos(elev) * dist,
          cy + Math.sin(azimuth) * Math.cos(elev) * dist,
          cz + Math.sin(elev) * dist,
        ];
        const desiredTarget = [
          cx + targetShiftX,
          cy + targetShiftY,
          cz + targetShiftZ,
        ];

        for (let i = 0; i < 3; i++) {
          base.currentPos[i] = lerp(base.currentPos[i], desiredPos[i], 0.12);
          base.currentTarget[i] = lerp(base.currentTarget[i], desiredTarget[i], 0.12);
        }

        api.setCameraLookAt(base.currentPos, base.currentTarget, 0);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isReady, allowOrbit, scrollStateRef]);

  // Exploded View translation along Sketchfab's Z-up axis
  useEffect(() => {
    const api = apiRef.current;
    const base = baseCamRef.current;
    if (!isReady || !api || !base) return;

    const scale = base.dist * 0.28;
    movableNodesRef.current.forEach((node) => {
      const targetPos = exploded
        ? [
            node.basePos[0],
            node.basePos[1],
            node.basePos[2] + node.zOffset * scale,
          ]
        : [...node.basePos];

      api.translate(node.instanceID, targetPos, {
        duration: 0.65,
        easing: 'easeOutQuad',
      });
    });
  }, [exploded, isReady]);

  return (
    <div
      onMouseEnter={() => {
        if (interactiveHover) onHoverChange?.(true);
      }}
      onMouseLeave={() => {
        if (interactiveHover) onHoverChange?.(false);
      }}
      className={`fixed inset-0 z-10 ${
        interactiveHover || allowOrbit ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Subtle studio vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.03) 0%, rgba(9,9,11,0.55) 75%)',
        }}
      />

      {!isReady && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="border border-zinc-800 bg-[#0D0D0F] px-4 py-2 font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
            Carregando modelo 3D...
          </div>
        </div>
      )}

      <iframe
        ref={iframeRef}
        title="Nike Shox R4 3D"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        className={`h-full w-full border-0 transition-opacity duration-500 ${
          isReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Clean Editorial Callout Cards in X-Ray mode */}
      {showHotspots && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-[500px] w-full max-w-4xl">
            {EXPLODED_HOTSPOTS.map((spot, index) => {
              const positions = [
                'top-10 right-6 sm:right-14',
                'top-24 left-6 sm:left-14',
                'bottom-24 right-6 sm:right-16',
                'bottom-8 left-6 sm:left-20',
              ];
              return (
                <div
                  key={spot.id}
                  className={`absolute ${positions[index % positions.length]} w-56 sm:w-64 border border-zinc-800 bg-[#0D0D0F]/90 p-3`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-1.5 w-1.5 bg-[#FF5500]" />
                    <span className="font-mono text-[9px] tracking-[0.14em] text-zinc-400 uppercase">
                      {spot.tag}
                    </span>
                  </div>
                  <p className="font-display text-xs font-semibold text-zinc-100">
                    {spot.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-zinc-400">
                    {spot.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
