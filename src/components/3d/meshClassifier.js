import * as THREE from 'three';

export const LAYER_OFFSETS = {
  upper: 0.52,
  plate: 0.14,
  columns: -0.26,
  outsole: -0.54,
};

/**
 * Normalizes a loaded GLTF scene to a consistent unit scale and centered origin,
 * then inspects every mesh's boundingBox Y, material color, and node/material name
 * to assign it to one of four anatomical Nike Shox R4 layers:
 * 'upper' | 'plate' | 'columns' | 'outsole'.
 */
export function prepareAndClassifyShoxScene(sourceScene) {
  const root = sourceScene.clone(true);
  root.updateMatrixWorld(true);

  const initialBox = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  initialBox.getSize(size);
  initialBox.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const targetSize = 2.6;
  const normScale = targetSize / maxDim;

  root.scale.setScalar(normScale);
  root.position.set(
    -center.x * normScale,
    -center.y * normScale,
    -center.z * normScale
  );
  root.updateMatrixWorld(true);

  const normalizedBox = new THREE.Box3().setFromObject(root);
  const totalHeight = normalizedBox.max.y - normalizedBox.min.y || 1;
  const minY = normalizedBox.min.y;

  const meshes = [];

  root.traverse((child) => {
    if (!child.isMesh) return;

    child.castShadow = true;
    child.receiveShadow = true;

    const meshBox = new THREE.Box3().setFromObject(child);
    const meshCenter = new THREE.Vector3();
    meshBox.getCenter(meshCenter);

    const yNorm = (meshCenter.y - minY) / totalHeight;
    const nameStr = `${child.name || ''} ${child.material?.name || ''}`.toLowerCase();

    // Detect Max Orange hue on material if present
    let isOrangeMaterial = false;
    const mat = Array.isArray(child.material) ? child.material[0] : child.material;
    if (mat && mat.color) {
      const hsl = {};
      mat.color.getHSL(hsl);
      // Hue around orange (0.01 - 0.11) with high saturation
      if (hsl.h >= 0.01 && hsl.h <= 0.12 && hsl.s > 0.45 && hsl.l > 0.2) {
        isOrangeMaterial = true;
      }
    }

    let layer = 'upper';
    if (
      /outsole|tread|rubber|bottom|solado/.test(nameStr) ||
      yNorm < 0.15
    ) {
      layer = 'outsole';
    } else if (
      /shox|column|spring|pillar|coil|orange/.test(nameStr) ||
      (isOrangeMaterial && yNorm < 0.45) ||
      (yNorm >= 0.15 && yNorm < 0.30)
    ) {
      layer = 'columns';
    } else if (
      /plate|pebax|shank|midsole|stabilizer/.test(nameStr) ||
      (yNorm >= 0.30 && yNorm < 0.42)
    ) {
      layer = 'plate';
    } else {
      layer = 'upper';
    }

    // Compute parent's world Y scale so local Y translation maps accurately to world Y
    const parentWorldScale = new THREE.Vector3(1, 1, 1);
    if (child.parent) {
      child.parent.getWorldScale(parentWorldScale);
    }

    child.userData.baseY = child.position.y;
    child.userData.layer = layer;
    child.userData.worldScaleY = parentWorldScale.y || 1;

    meshes.push(child);
  });

  return { root, meshes };
}
