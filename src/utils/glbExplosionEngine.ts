import * as THREE from 'three';
import type { ExplodedPartMesh, ExplosionZoneId } from '../types/weapon.types';
import { TARGET_WORLD_WEAPON_LENGTH } from '../config/constants';

export interface BuiltWeaponAssembly {
  rootGroup: THREE.Group;
  zoneGroups: ExplodedPartMesh[];
  zoneMaterials: Map<ExplosionZoneId, THREE.MeshStandardMaterial[]>;
}

const ZONE_OFFSETS: Record<ExplosionZoneId, { offset: [number, number, number]; rotZ: number }> = {
  IRON_SIGHT: { offset: [-0.14, 0.44, 0.0], rotZ: 0.0 },
  MAGAZINE: { offset: [-0.22, -0.52, 0.0], rotZ: 0.16 },
  STOCK: { offset: [0.76, -0.03, 0.0], rotZ: 0.0 },
  BARREL: { offset: [-0.72, 0.06, 0.0], rotZ: 0.0 },
  PISTOL_GRIP: { offset: [0.30, -0.36, 0.0], rotZ: -0.05 },
  UPPER_RECEIVER: { offset: [-0.12, 0.22, 0.0], rotZ: 0.0 },
  LOWER_RECEIVER: { offset: [0.0, 0.0, 0.0], rotZ: 0.0 },
};

interface ExtractedIsland {
  geometry: THREE.BufferGeometry;
  material: THREE.Material | THREE.Material[];
  sourceName: string;
  bbox: THREE.Box3;
  centroid: THREE.Vector3;
}

function extractMeshIslandsInWorldSpace(mesh: THREE.Mesh): ExtractedIsland[] {
  const geom = mesh.geometry;
  const posAttr = geom.attributes.position;
  if (!posAttr || posAttr.count === 0) return [];

  const vertexCount = posAttr.count;
  const normAttr = geom.attributes.normal;
  const uvAttr = geom.attributes.uv;

  const worldPositions = new Float32Array(vertexCount * 3);
  const worldNormals = new Float32Array(vertexCount * 3);

  const skinnedMesh = mesh as THREE.SkinnedMesh;
  const isSkinned = Boolean(skinnedMesh.isSkinnedMesh && skinnedMesh.skeleton);

  if (isSkinned) {
    skinnedMesh.skeleton.update();
  }

  const tempPos = new THREE.Vector3();
  const tempNorm = new THREE.Vector3();
  const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);

  for (let i = 0; i < vertexCount; i++) {
    tempPos.fromBufferAttribute(posAttr, i);
    if (isSkinned && typeof skinnedMesh.applyBoneTransform === 'function') {
      skinnedMesh.applyBoneTransform(i, tempPos);
    }
    tempPos.applyMatrix4(mesh.matrixWorld);
    worldPositions[i * 3] = tempPos.x;
    worldPositions[i * 3 + 1] = tempPos.y;
    worldPositions[i * 3 + 2] = tempPos.z;

    if (normAttr) {
      tempNorm.fromBufferAttribute(normAttr, i).applyMatrix3(normalMatrix).normalize();
      worldNormals[i * 3] = tempNorm.x;
      worldNormals[i * 3 + 1] = tempNorm.y;
      worldNormals[i * 3 + 2] = tempNorm.z;
    }
  }

  const indexAttr = geom.index;
  const indices: ArrayLike<number> = indexAttr
    ? indexAttr.array
    : Array.from({ length: vertexCount }, (_, idx) => idx);

  const parent = new Int32Array(vertexCount);
  for (let i = 0; i < vertexCount; i++) parent[i] = i;

  const find = (x: number): number => {
    let root = x;
    while (parent[root] !== root) root = parent[root];
    let curr = x;
    while (curr !== root) {
      const nxt = parent[curr];
      parent[curr] = root;
      curr = nxt;
    }
    return root;
  };

  const triCount = Math.floor(indices.length / 3);
  for (let t = 0; t < triCount; t++) {
    const a = indices[t * 3];
    const b = indices[t * 3 + 1];
    const c = indices[t * 3 + 2];
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
    const rb2 = find(b);
    const rc = find(c);
    if (rb2 !== rc) parent[rb2] = rc;
  }

  const islandTris = new Map<number, number[]>();
  for (let t = 0; t < triCount; t++) {
    const a = indices[t * 3];
    const b = indices[t * 3 + 1];
    const c = indices[t * 3 + 2];
    const r = find(a);
    let list = islandTris.get(r);
    if (!list) {
      list = [];
      islandTris.set(r, list);
    }
    list.push(a, b, c);
  }

  const sourceName = `${mesh.name} ${mesh.parent?.name || ''} ${mesh.parent?.parent?.name || ''}`.toLowerCase();
  const islands: ExtractedIsland[] = [];

  islandTris.forEach((triVerts) => {
    const localMap = new Map<number, number>();
    const newIndices: number[] = [];
    const newPos: number[] = [];
    const newNorm: number[] = [];
    const newUv: number[] = [];
    const bbox = new THREE.Box3();
    const vTmp = new THREE.Vector3();

    for (let k = 0; k < triVerts.length; k++) {
      const oldIdx = triVerts[k];
      let newIdx = localMap.get(oldIdx);
      if (newIdx === undefined) {
        newIdx = localMap.size;
        localMap.set(oldIdx, newIdx);

        const px = worldPositions[oldIdx * 3];
        const py = worldPositions[oldIdx * 3 + 1];
        const pz = worldPositions[oldIdx * 3 + 2];
        newPos.push(px, py, pz);
        vTmp.set(px, py, pz);
        bbox.expandByPoint(vTmp);

        if (normAttr) {
          newNorm.push(
            worldNormals[oldIdx * 3],
            worldNormals[oldIdx * 3 + 1],
            worldNormals[oldIdx * 3 + 2]
          );
        }
        if (uvAttr) {
          newUv.push(uvAttr.getX(oldIdx), uvAttr.getY(oldIdx));
        }
      }
      newIndices.push(newIdx);
    }

    const subGeom = new THREE.BufferGeometry();
    subGeom.setAttribute('position', new THREE.Float32BufferAttribute(newPos, 3));
    if (newNorm.length > 0) {
      subGeom.setAttribute('normal', new THREE.Float32BufferAttribute(newNorm, 3));
    }
    if (newUv.length > 0) {
      subGeom.setAttribute('uv', new THREE.Float32BufferAttribute(newUv, 2));
    }
    subGeom.setIndex(newIndices);
    if (newNorm.length === 0) {
      subGeom.computeVertexNormals();
    }

    const centroid = new THREE.Vector3();
    bbox.getCenter(centroid);

    islands.push({
      geometry: subGeom,
      material: mesh.material,
      sourceName,
      bbox,
      centroid,
    });
  });

  return islands;
}

function classifyIslandZone(
  island: ExtractedIsland,
  overallMin: THREE.Vector3,
  overallSpan: THREE.Vector3
): ExplosionZoneId {
  const name = island.sourceName;

  const normL = (island.centroid.x - overallMin.x) / Math.max(0.0001, overallSpan.x);
  const normH = (island.centroid.y - overallMin.y) / Math.max(0.0001, overallSpan.y);
  const normMaxH = (island.bbox.max.y - overallMin.y) / Math.max(0.0001, overallSpan.y);

  if (
    name.includes('sniperscope') ||
    name.includes('scope') ||
    name.includes('holo') ||
    name.includes('tritium') ||
    name.includes('glass')
  ) {
    return 'IRON_SIGHT';
  }
  if (name.includes('magazine') || name.includes('mag_')) {
    return 'MAGAZINE';
  }
  if (name.includes('silencer')) {
    return 'BARREL';
  }

  if (normH > 0.81 || (normMaxH > 0.91 && normH > 0.74)) {
    return 'IRON_SIGHT';
  }
  if (normH < 0.40 && normL >= 0.25 && normL <= 0.57) {
    return 'MAGAZINE';
  }
  if (normL > 0.71) {
    return 'STOCK';
  }
  if (normL < 0.34) {
    return 'BARREL';
  }
  if (normH < 0.44 && normL > 0.55 && normL <= 0.74) {
    return 'PISTOL_GRIP';
  }
  if (normH >= 0.62) {
    return 'UPPER_RECEIVER';
  }

  return 'LOWER_RECEIVER';
}

/**
 * Section 3.1 & 3.2: Enhances weapon PBR materials for +20% perceived brightness,
 * sharper anisotropic texture filtering, and crisp edge definition against dark backgrounds.
 */
function createEnhancedZoneMaterial(
  baseMat: THREE.Material
): THREE.MeshStandardMaterial {
  const std = baseMat.clone() as THREE.MeshStandardMaterial;

  if ('color' in std && std.color) {
    // Lift dark gunmetal base luminance by ~22% while preserving hue & texture saturation
    const hsl = { h: 0, s: 0, l: 0 };
    std.color.getHSL(hsl);
    const boostedL = Math.min(1.0, Math.max(hsl.l * 1.24, 0.78));
    std.color.setHSL(hsl.h, hsl.s, boostedL);
  }

  if ('metalness' in std) {
    // Balanced metallic response so diffuse textures remain bright and crisp
    std.metalness = THREE.MathUtils.clamp((std.metalness ?? 0.5) * 0.75, 0.38, 0.58);
    std.roughness = THREE.MathUtils.clamp((std.roughness ?? 0.4) * 0.82, 0.22, 0.44);
    std.envMapIntensity = 2.25;
  }

  // Boost texture sharpness via anisotropic filtering
  const maps = [std.map, std.normalMap, std.roughnessMap, std.metalnessMap, std.emissiveMap];
  for (const tex of maps) {
    if (tex) {
      tex.anisotropy = 8;
      tex.needsUpdate = true;
    }
  }

  // Subtle base ambient lift so crevices never crush into pure black
  if ('emissive' in std && std.emissive) {
    if (std.emissive.r === 0 && std.emissive.g === 0 && std.emissive.b === 0 && !std.emissiveMap) {
      std.emissive.setRGB(0.035, 0.038, 0.048);
      std.emissiveIntensity = 0.65;
    }
  }

  return std;
}

export function buildExplodedWeaponAssembly(rawScene: THREE.Object3D): BuiltWeaponAssembly {
  rawScene.updateMatrixWorld(true);

  const allIslands: ExtractedIsland[] = [];
  const overallBox = new THREE.Box3();

  rawScene.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    const checkName = `${mesh.name} ${mesh.parent?.name || ''}`.toLowerCase();
    if (
      checkName.includes('environment') ||
      checkName.includes('skybox') ||
      checkName.includes('icosphere') ||
      checkName.includes('sphere_background')
    ) {
      return;
    }

    const islands = extractMeshIslandsInWorldSpace(mesh);
    for (const isl of islands) {
      overallBox.union(isl.bbox);
      allIslands.push(isl);
    }
  });

  const overallCenter = new THREE.Vector3();
  const overallSpan = new THREE.Vector3();
  overallBox.getCenter(overallCenter);
  overallBox.getSize(overallSpan);

  const normScale = TARGET_WORLD_WEAPON_LENGTH / Math.max(0.0001, overallSpan.x);

  const rootGroup = new THREE.Group();
  const zoneBuckets = new Map<ExplosionZoneId, THREE.Group>();
  const zoneMaterials = new Map<ExplosionZoneId, THREE.MeshStandardMaterial[]>();
  const zoneMaterialCache = new Map<string, THREE.MeshStandardMaterial>();

  const zoneOrder: ExplosionZoneId[] = [
    'IRON_SIGHT',
    'MAGAZINE',
    'STOCK',
    'BARREL',
    'PISTOL_GRIP',
    'UPPER_RECEIVER',
    'LOWER_RECEIVER',
  ];

  for (const zId of zoneOrder) {
    const g = new THREE.Group();
    g.name = `ZONE_${zId}`;
    zoneBuckets.set(zId, g);
    zoneMaterials.set(zId, []);
    rootGroup.add(g);
  }

  const getMaterialForZone = (
    zone: ExplosionZoneId,
    mat: THREE.Material
  ): THREE.MeshStandardMaterial => {
    const key = `${zone}_${mat.uuid}`;
    const cached = zoneMaterialCache.get(key);
    if (cached) return cached;

    const enhanced = createEnhancedZoneMaterial(mat);
    zoneMaterialCache.set(key, enhanced);
    zoneMaterials.get(zone)!.push(enhanced);
    return enhanced;
  };

  for (const isl of allIslands) {
    const zone = classifyIslandZone(isl, overallBox.min, overallSpan);

    isl.geometry.translate(-overallCenter.x, -overallCenter.y, -overallCenter.z);
    isl.geometry.scale(normScale, normScale, normScale);
    isl.geometry.computeBoundingSphere();

    const mat = Array.isArray(isl.material)
      ? isl.material.map((m) => getMaterialForZone(zone, m))
      : getMaterialForZone(zone, isl.material);

    const partMesh = new THREE.Mesh(isl.geometry, mat);
    partMesh.castShadow = true;
    partMesh.receiveShadow = true;

    const bucket = zoneBuckets.get(zone)!;
    bucket.add(partMesh);
  }

  const zoneGroups: ExplodedPartMesh[] = zoneOrder.map((zone) => {
    const groupObj = zoneBuckets.get(zone)!;
    const spec = ZONE_OFFSETS[zone];
    return {
      object: groupObj,
      zone,
      baseLocalPos: groupObj.position.clone(),
      baseLocalRot: groupObj.rotation.clone(),
      worldOffset: new THREE.Vector3(...spec.offset),
      rotZOffset: spec.rotZ,
    };
  });

  return {
    rootGroup,
    zoneGroups,
    zoneMaterials,
  };
}
