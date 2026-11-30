import * as THREE from 'three';
import type { FloatingIngredientKey } from '../../data/ingredients';

interface BotanicalMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * Generates high-resolution (512x512) paired multi-hue albedo, bump, and roughness
 * maps in memory so every floating botanical displays rich natural color shades,
 * recessed dark crevices, sunlit ridges, and organic specular micro-variation.
 */
function createBotanicalMaps(
  gradientStops: [number, string][],
  grainHex: string,
  grainCount: number,
  options: {
    streaks?: boolean;
    streakColor?: string;
    highlightStreakColor?: string;
    striations?: number;
    baseRoughnessHex?: string;
    highlightRoughnessHex?: string;
    blotchWarmRgba?: string;
    blotchDarkRgba?: string;
    maxAnisotropy?: number;
  } = {}
): BotanicalMaps {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const btx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rtx = roughCanvas.getContext('2d');

  if (ctx && btx && rtx) {
    const grad = ctx.createLinearGradient(0, 0, size, size);
    gradientStops.forEach(([stop, hex]) => grad.addColorStop(stop, hex));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Rich multi-layered organic mottling & natural shade transitions
    for (let b = 0; b < 24; b++) {
      const bx = Math.abs((Math.sin(b * 41.7) * 43758.54) % 1) * size;
      const by = Math.abs((Math.cos(b * 19.3) * 24634.63) % 1) * size;
      const br = 36 + (b % 5) * 28;
      const rad = ctx.createRadialGradient(bx, by, 4, bx, by, br);
      rad.addColorStop(
        0,
        b % 2 === 0
          ? options.blotchWarmRgba ?? 'rgba(255,215,150,0.22)'
          : options.blotchDarkRgba ?? 'rgba(16,7,2,0.32)'
      );
      rad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, size, size);
    }

    btx.fillStyle = '#808080';
    btx.fillRect(0, 0, size, size);

    rtx.fillStyle = options.baseRoughnessHex ?? '#b6b6b6';
    rtx.fillRect(0, 0, size, size);

    if (options.streaks) {
      const count = options.striations ?? 72;
      for (let i = 0; i < count; i++) {
        const y = (i / count) * size;
        ctx.strokeStyle =
          i % 3 === 0
            ? options.highlightStreakColor ?? options.streakColor ?? grainHex
            : options.streakColor ?? grainHex;
        ctx.globalAlpha = 0.24 + (i % 3) * 0.1;
        ctx.lineWidth = 1.5 + (i % 3);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(size * 0.35, y + 14, size * 0.65, y - 14, size, y);
        ctx.stroke();

        btx.strokeStyle = i % 2 === 0 ? '#eaeaea' : '#242424';
        btx.globalAlpha = 0.36;
        btx.lineWidth = 2.2;
        btx.beginPath();
        btx.moveTo(0, y);
        btx.bezierCurveTo(size * 0.35, y + 14, size * 0.65, y - 14, size, y);
        btx.stroke();

        rtx.strokeStyle =
          i % 2 === 0
            ? options.highlightRoughnessHex ?? '#646464'
            : options.baseRoughnessHex ?? '#dcdcdc';
        rtx.globalAlpha = 0.38;
        rtx.lineWidth = 2.2;
        rtx.beginPath();
        rtx.moveTo(0, y);
        rtx.bezierCurveTo(size * 0.35, y + 14, size * 0.65, y - 14, size, y);
        rtx.stroke();
      }
    }

    // Fine organic pores, cellular grain, and deep shadow pits
    ctx.fillStyle = grainHex;
    for (let i = 0; i < grainCount; i++) {
      const x = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) * size;
      const y = Math.abs((Math.sin(i * 78.233) * 43758.5453) % 1) * size;
      const r = 1.2 + (i % 5) * 1.1;

      ctx.globalAlpha = 0.12 + (i % 6) * 0.05;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      btx.fillStyle = i % 2 === 0 ? '#ededed' : '#1b1b1b';
      btx.globalAlpha = 0.28 + (i % 4) * 0.07;
      btx.beginPath();
      btx.arc(x, y, r * 1.25, 0, Math.PI * 2);
      btx.fill();

      rtx.fillStyle =
        i % 3 === 0 ? options.highlightRoughnessHex ?? '#555555' : '#e0e0e0';
      rtx.globalAlpha = 0.25;
      rtx.beginPath();
      rtx.arc(x, y, r * 1.15, 0, Math.PI * 2);
      rtx.fill();
    }
  }

  const aniso = options.maxAnisotropy ?? 4;

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = aniso;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = aniso;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = aniso;

  return { map, bumpMap, roughnessMap };
}

/**
 * Applies smooth botanical per-vertex shading (shadowed base -> rich midtone -> sunlit tip)
 * to give extruded or curved organic geometries authentic natural light-to-shadow gradation.
 */
function applyBotanicalVertexShading(
  geometry: THREE.BufferGeometry,
  lowHex: number,
  midHex: number,
  highHex: number
): void {
  geometry.computeBoundingBox();
  const bbox = geometry.boundingBox;
  if (!bbox) return;
  const pos = geometry.attributes.position;
  const minY = bbox.min.y;
  const spanY = Math.max(0.001, bbox.max.y - minY);

  const cLow = new THREE.Color(lowHex);
  const cMid = new THREE.Color(midHex);
  const cHigh = new THREE.Color(highHex);
  const tmp = new THREE.Color();

  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp((pos.getY(i) - minY) / spanY, 0, 1);
    if (t < 0.5) {
      tmp.lerpColors(cLow, cMid, t * 2);
    } else {
      tmp.lerpColors(cMid, cHigh, (t - 0.5) * 2);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

export function isSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export interface IngredientModelFactoryContext {
  textures: THREE.Texture[];
  dispose: () => void;
  build: (key: FloatingIngredientKey, scale?: number) => THREE.Group;
}

export function createIngredientFactory(maxAnisotropy = 4): IngredientModelFactoryContext {
  const leafMaps = createBotanicalMaps(
    [
      [0, '#2a1206'],
      [0.32, '#7c3c16'],
      [0.68, '#ce8235'],
      [1, '#f7cb72'],
    ],
    '#1b0a03',
    760,
    {
      streaks: true,
      streakColor: '#4c230c',
      highlightStreakColor: '#f3c168',
      striations: 68,
      baseRoughnessHex: '#929292',
      highlightRoughnessHex: '#464646',
      maxAnisotropy,
    }
  );

  const gingerMaps = createBotanicalMaps(
    [
      [0, '#663f19'],
      [0.38, '#bf8c4c'],
      [0.72, '#e6c588'],
      [1, '#d89b79'],
    ],
    '#43270d',
    820,
    {
      streaks: true,
      streakColor: '#66401b',
      highlightStreakColor: '#edd29c',
      striations: 78,
      baseRoughnessHex: '#c0c0c0',
      highlightRoughnessHex: '#7a7a7a',
      blotchWarmRgba: 'rgba(240,180,145,0.22)',
      maxAnisotropy,
    }
  );

  const cardamomMaps = createBotanicalMaps(
    [
      [0, '#2f431a'],
      [0.42, '#698541'],
      [0.78, '#b5cb7e'],
      [1, '#e1eab6'],
    ],
    '#213011',
    600,
    {
      streaks: true,
      streakColor: '#445a25',
      highlightStreakColor: '#e4eeB6',
      striations: 88,
      baseRoughnessHex: '#a4a4a4',
      highlightRoughnessHex: '#5e5e5e',
      blotchWarmRgba: 'rgba(225,235,165,0.24)',
      maxAnisotropy,
    }
  );

  const cinnamonMaps = createBotanicalMaps(
    [
      [0, '#2c0f05'],
      [0.38, '#7a3516'],
      [0.76, '#c56e36'],
      [1, '#e39b5e'],
    ],
    '#1d0903',
    760,
    {
      streaks: true,
      streakColor: '#3f1909',
      highlightStreakColor: '#e09457',
      striations: 84,
      baseRoughnessHex: '#d0d0d0',
      highlightRoughnessHex: '#848484',
      maxAnisotropy,
    }
  );

  const cloveMaps = createBotanicalMaps(
    [
      [0, '#1a0a05'],
      [0.48, '#5a2815'],
      [0.82, '#9a4d28'],
      [1, '#c46c39'],
    ],
    '#110502',
    520,
    {
      streaks: true,
      streakColor: '#2d1208',
      highlightStreakColor: '#be6a39',
      striations: 44,
      baseRoughnessHex: '#9c9c9c',
      highlightRoughnessHex: '#464646',
      maxAnisotropy,
    }
  );

  const pepperMaps = createBotanicalMaps(
    [
      [0, '#0d0b0a'],
      [0.45, '#2b221d'],
      [0.82, '#55463b'],
      [1, '#796759'],
    ],
    '#070505',
    1150,
    {
      streaks: false,
      baseRoughnessHex: '#c8c8c8',
      highlightRoughnessHex: '#4a4a4a',
      blotchWarmRgba: 'rgba(135,112,92,0.25)',
      maxAnisotropy,
    }
  );

  const jaggeryMaps = createBotanicalMaps(
    [
      [0, '#4c2005'],
      [0.4, '#a65a1a'],
      [0.78, '#eb9f43'],
      [1, '#f8cc76'],
    ],
    '#341403',
    640,
    {
      streaks: false,
      baseRoughnessHex: '#7e7e7e',
      highlightRoughnessHex: '#303030',
      maxAnisotropy,
    }
  );

  const starAniseMaps = createBotanicalMaps(
    [
      [0, '#2b1007'],
      [0.48, '#7c391b'],
      [0.85, '#bd6738'],
      [1, '#dc8b55'],
    ],
    '#1b0803',
    580,
    {
      streaks: true,
      streakColor: '#451a0c',
      highlightStreakColor: '#da8550',
      striations: 48,
      baseRoughnessHex: '#adadad',
      highlightRoughnessHex: '#5a5a5a',
      maxAnisotropy,
    }
  );

  const nutmegMaps = createBotanicalMaps(
    [
      [0, '#2a150b'],
      [0.42, '#794d35'],
      [0.78, '#b88867'],
      [1, '#d8b090'],
    ],
    '#1b0c05',
    680,
    {
      streaks: true,
      streakColor: '#3f2012',
      highlightStreakColor: '#d9b292',
      striations: 62,
      baseRoughnessHex: '#949494',
      highlightRoughnessHex: '#4c4c4c',
      maxAnisotropy,
    }
  );

  const fennelMaps = createBotanicalMaps(
    [
      [0, '#51662e'],
      [0.48, '#9cb365'],
      [0.85, '#d6d482'],
      [1, '#ece7a6'],
    ],
    '#38491d',
    440,
    {
      streaks: true,
      streakColor: '#586c32',
      highlightStreakColor: '#eeeaa8',
      striations: 82,
      baseRoughnessHex: '#a2a2a2',
      highlightRoughnessHex: '#5c5c5c',
      maxAnisotropy,
    }
  );

  const allMapPairs = [
    leafMaps,
    gingerMaps,
    cardamomMaps,
    cinnamonMaps,
    cloveMaps,
    pepperMaps,
    jaggeryMaps,
    starAniseMaps,
    nutmegMaps,
    fennelMaps,
  ];
  const textures: THREE.Texture[] = allMapPairs.flatMap((m) => [
    m.map,
    m.bumpMap,
    m.roughnessMap,
  ]);

  const makeCurledLeafMesh = (scaleFactor: number, colorTint: number) => {
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, -0.8);
    leafShape.bezierCurveTo(0.46, -0.46, 0.56, 0.26, 0, 0.9);
    leafShape.bezierCurveTo(-0.56, 0.26, -0.46, -0.46, 0, -0.8);

    const bladeGeo = new THREE.ExtrudeGeometry(leafShape, {
      depth: 0.024,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.014,
      bevelSegments: 2,
      curveSegments: 22,
    });
    bladeGeo.center();
    const pos = bladeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      pos.setZ(i, z + Math.sin(y * 2.4) * 0.11 + x * x * 0.3);
    }
    bladeGeo.computeVertexNormals();
    applyBotanicalVertexShading(bladeGeo, 0x5c2e14, 0xc77d38, 0xffe096);

    const leafMat = new THREE.MeshPhysicalMaterial({
      map: leafMaps.map,
      bumpMap: leafMaps.bumpMap,
      bumpScale: 0.055,
      roughnessMap: leafMaps.roughnessMap,
      vertexColors: true,
      color: colorTint,
      roughness: 0.45,
      metalness: 0.05,
      clearcoat: 0.28,
      clearcoatRoughness: 0.34,
    });

    const subGroup = new THREE.Group();
    subGroup.add(new THREE.Mesh(bladeGeo, leafMat));

    const veinMat = new THREE.MeshStandardMaterial({
      color: 0xf6c973,
      roughness: 0.3,
      metalness: 0.16,
    });
    const midribCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.96, -0.02),
      new THREE.Vector3(0, -0.2, 0.03),
      new THREE.Vector3(0, 0.4, 0.075),
      new THREE.Vector3(0, 0.84, 0.04),
    ]);
    subGroup.add(new THREE.Mesh(new THREE.TubeGeometry(midribCurve, 18, 0.022, 8, false), veinMat));

    [-0.32, 0.02, 0.36].forEach((vy) => {
      [-1, 1].forEach((side) => {
        const lat = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, vy, 0.035),
          new THREE.Vector3(side * 0.2, vy + 0.12, 0.055),
          new THREE.Vector3(side * 0.36, vy + 0.25, 0.09),
        ]);
        subGroup.add(new THREE.Mesh(new THREE.TubeGeometry(lat, 8, 0.011, 6, false), veinMat));
      });
    });

    subGroup.scale.setScalar(scaleFactor);
    return subGroup;
  };

  const build = (key: FloatingIngredientKey, scale = 1): THREE.Group => {
    const group = new THREE.Group();
    group.userData.ingredientKey = key;

    switch (key) {
      case 'assam-tea': {
        const primary = makeCurledLeafMesh(1.0, 0xf2c894);
        primary.rotation.set(0.12, 0.18, -0.15);
        group.add(primary);

        const secondary = makeCurledLeafMesh(0.74, 0xc7894c);
        secondary.position.set(0.28, -0.22, -0.16);
        secondary.rotation.set(-0.25, -0.45, 0.52);
        group.add(secondary);

        const goldenTip = new THREE.Mesh(
          new THREE.ConeGeometry(0.055, 0.36, 12),
          new THREE.MeshStandardMaterial({
            color: 0xfad785,
            roughness: 0.25,
            metalness: 0.24,
          })
        );
        goldenTip.position.set(-0.18, 0.48, 0.12);
        goldenTip.rotation.z = 0.4;
        group.add(goldenTip);
        break;
      }

      case 'fresh-ginger': {
        const skinMat = new THREE.MeshStandardMaterial({
          map: gingerMaps.map,
          bumpMap: gingerMaps.bumpMap,
          bumpScale: 0.058,
          roughnessMap: gingerMaps.roughnessMap,
          vertexColors: true,
          color: 0xf5dfb8,
          roughness: 0.65,
          metalness: 0.02,
        });
        const fleshMat = new THREE.MeshPhysicalMaterial({
          color: 0xfae7a2,
          roughness: 0.2,
          metalness: 0.02,
          clearcoat: 0.85,
          clearcoatRoughness: 0.12,
          sheen: 0.4,
          sheenColor: new THREE.Color(0xfff1be),
        });
        const ringMat = new THREE.MeshStandardMaterial({
          color: 0xd6a654,
          roughness: 0.4,
        });

        const bodyGeo = new THREE.CapsuleGeometry(0.24, 0.58, 12, 20);
        applyBotanicalVertexShading(bodyGeo, 0x80572a, 0xd4a464, 0xf5d69c);
        const mainBody = new THREE.Mesh(bodyGeo, skinMat);
        mainBody.rotation.z = Math.PI / 2.6;
        group.add(mainBody);

        const knob1Geo = new THREE.CapsuleGeometry(0.18, 0.34, 10, 18);
        applyBotanicalVertexShading(knob1Geo, 0x8e5f2e, 0xdcb072, 0xeeaa8d);
        const knob1 = new THREE.Mesh(knob1Geo, skinMat);
        knob1.position.set(0.3, 0.22, 0.08);
        knob1.rotation.set(0.3, 0.2, -0.5);
        group.add(knob1);

        const knob2Geo = new THREE.CapsuleGeometry(0.16, 0.28, 10, 16);
        applyBotanicalVertexShading(knob2Geo, 0x7d5327, 0xd4a262, 0xf2d296);
        const knob2 = new THREE.Mesh(knob2Geo, skinMat);
        knob2.position.set(-0.35, 0.14, -0.07);
        knob2.rotation.set(-0.2, 0.1, 0.72);
        group.add(knob2);

        const shootBud = new THREE.Mesh(
          new THREE.ConeGeometry(0.09, 0.18, 12),
          new THREE.MeshStandardMaterial({ color: 0xe8a58e, roughness: 0.48 })
        );
        shootBud.position.set(0.42, 0.42, 0.1);
        shootBud.rotation.z = -0.55;
        group.add(shootBud);

        const slice1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.23, 0.06, 22), fleshMat);
        slice1.position.set(-0.42, -0.22, 0.16);
        slice1.rotation.set(0.4, 0.2, 0.9);
        group.add(slice1);

        const sliceCore = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.064, 18), ringMat);
        sliceCore.position.copy(slice1.position);
        sliceCore.rotation.copy(slice1.rotation);
        group.add(sliceCore);
        break;
      }

      case 'green-cardamom': {
        const podPts = [
          new THREE.Vector2(0.01, -0.58),
          new THREE.Vector2(0.17, -0.42),
          new THREE.Vector2(0.33, -0.14),
          new THREE.Vector2(0.35, 0.12),
          new THREE.Vector2(0.2, 0.4),
          new THREE.Vector2(0.045, 0.56),
          new THREE.Vector2(0.01, 0.62),
        ];
        const podGeo = new THREE.LatheGeometry(podPts, 30);
        applyBotanicalVertexShading(podGeo, 0x455c25, 0x9bb766, 0xd8e5a2);
        const podMat = new THREE.MeshStandardMaterial({
          map: cardamomMaps.map,
          bumpMap: cardamomMaps.bumpMap,
          bumpScale: 0.055,
          roughnessMap: cardamomMaps.roughnessMap,
          vertexColors: true,
          color: 0xe6f0c5,
          roughness: 0.52,
          metalness: 0.04,
        });
        const ribMat = new THREE.MeshStandardMaterial({
          color: 0xdceba9,
          roughness: 0.42,
          metalness: 0.04,
        });
        group.add(new THREE.Mesh(podGeo, podMat));

        for (let r = 0; r < 6; r++) {
          const ang = (r / 6) * Math.PI * 2;
          const flare = r % 2 === 0 ? 0.36 : 0.34;
          const ribCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(Math.cos(ang) * 0.05, -0.54, Math.sin(ang) * 0.05),
            new THREE.Vector3(Math.cos(ang) * flare, 0, Math.sin(ang) * flare),
            new THREE.Vector3(Math.cos(ang) * 0.05, 0.54, Math.sin(ang) * 0.05),
          ]);
          group.add(
            new THREE.Mesh(
              new THREE.TubeGeometry(ribCurve, 16, r % 2 === 0 ? 0.022 : 0.013, 6, false),
              ribMat
            )
          );
        }

        const seedMat = new THREE.MeshPhysicalMaterial({
          color: 0x381c0e,
          roughness: 0.22,
          clearcoat: 0.72,
        });
        [
          [0.24, -0.06, 0.25],
          [0.22, 0.06, 0.26],
        ].forEach(([sx, sy, sz]) => {
          const seed = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06, 0), seedMat);
          seed.position.set(sx, sy, sz);
          group.add(seed);
        });
        group.rotation.z = 0.35;
        break;
      }

      case 'cinnamon': {
        const outerGeo = new THREE.CylinderGeometry(0.17, 0.18, 1.36, 24, 6, true);
        applyBotanicalVertexShading(outerGeo, 0x5c260e, 0xb86632, 0xe8a164);
        const outerMat = new THREE.MeshStandardMaterial({
          map: cinnamonMaps.map,
          bumpMap: cinnamonMaps.bumpMap,
          bumpScale: 0.062,
          roughnessMap: cinnamonMaps.roughnessMap,
          vertexColors: true,
          color: 0xf4c99c,
          roughness: 0.68,
          metalness: 0.03,
          side: THREE.DoubleSide,
        });
        const innerMat = new THREE.MeshStandardMaterial({
          map: cinnamonMaps.map,
          bumpMap: cinnamonMaps.bumpMap,
          bumpScale: 0.04,
          color: 0x692b12,
          roughness: 0.72,
          metalness: 0.04,
          side: THREE.DoubleSide,
        });
        const edgeHighlightMat = new THREE.MeshStandardMaterial({
          color: 0xdf9458,
          roughness: 0.55,
        });

        const quill1 = new THREE.Mesh(outerGeo, outerMat);
        quill1.position.set(-0.08, 0, 0);
        group.add(quill1);

        const quill2 = new THREE.Mesh(
          new THREE.CylinderGeometry(0.145, 0.155, 1.32, 22, 1, true),
          innerMat
        );
        quill2.position.set(0.08, 0.02, 0.03);
        group.add(quill2);

        const scrollCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.08, 0.02, 0),
          new THREE.Vector3(-0.19, 0.14, 0),
          new THREE.Vector3(0.0, 0.24, 0),
          new THREE.Vector3(0.22, 0.12, 0),
          new THREE.Vector3(0.2, -0.14, 0),
          new THREE.Vector3(-0.04, -0.22, 0),
          new THREE.Vector3(-0.22, -0.06, 0),
        ]);
        const coreTop = new THREE.Mesh(
          new THREE.TubeGeometry(scrollCurve, 28, 0.038, 8, false),
          edgeHighlightMat
        );
        coreTop.rotation.x = Math.PI / 2;
        coreTop.position.y = 0.65;
        group.add(coreTop);

        const coreBot = coreTop.clone();
        coreBot.position.y = -0.65;
        group.add(coreBot);

        group.rotation.set(0.2, 0.3, -0.45);
        break;
      }

      case 'cloves': {
        const stemGeo = new THREE.CylinderGeometry(0.085, 0.038, 0.72, 14, 4);
        applyBotanicalVertexShading(stemGeo, 0x261008, 0x6b321b, 0xa8552c);
        const stemMat = new THREE.MeshStandardMaterial({
          map: cloveMaps.map,
          bumpMap: cloveMaps.bumpMap,
          bumpScale: 0.048,
          roughnessMap: cloveMaps.roughnessMap,
          vertexColors: true,
          color: 0xe6b58f,
          roughness: 0.56,
          metalness: 0.06,
        });
        const budMat = new THREE.MeshPhysicalMaterial({
          color: 0xb86434,
          roughness: 0.28,
          metalness: 0.08,
          clearcoat: 0.62,
          clearcoatRoughness: 0.2,
        });

        const buildSingleClove = (s: number) => {
          const c = new THREE.Group();
          const stem = new THREE.Mesh(stemGeo, stemMat);
          stem.position.y = -0.18;
          c.add(stem);

          const bud = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), budMat);
          bud.position.y = 0.24;
          c.add(bud);

          for (let p = 0; p < 4; p++) {
            const ang = (p / 4) * Math.PI * 2;
            const petal = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.17, 6), stemMat);
            petal.position.set(Math.cos(ang) * 0.1, 0.2, Math.sin(ang) * 0.1);
            petal.rotation.z = -Math.cos(ang) * 0.62;
            petal.rotation.x = Math.sin(ang) * 0.62;
            c.add(petal);
          }
          c.scale.setScalar(s);
          return c;
        };

        const clove1 = buildSingleClove(1.0);
        clove1.rotation.z = -0.3;
        group.add(clove1);

        const clove2 = buildSingleClove(0.76);
        clove2.position.set(0.32, -0.12, 0.18);
        clove2.rotation.set(0.4, 0.2, 0.55);
        group.add(clove2);
        break;
      }

      case 'black-pepper': {
        const pepperMat = new THREE.MeshStandardMaterial({
          map: pepperMaps.map,
          bumpMap: pepperMaps.bumpMap,
          bumpScale: 0.075,
          roughnessMap: pepperMaps.roughnessMap,
          vertexColors: true,
          color: 0xc2b2a4,
          roughness: 0.58,
          metalness: 0.14,
        });
        const mainGeo = new THREE.IcosahedronGeometry(0.31, 3);
        const pPos = mainGeo.attributes.position;
        for (let i = 0; i < pPos.count; i++) {
          const vx = pPos.getX(i);
          const vy = pPos.getY(i);
          const vz = pPos.getZ(i);
          const n =
            1 +
            Math.sin(vx * 22) * Math.cos(vy * 22) * 0.07 +
            Math.sin(vz * 30) * 0.04;
          pPos.setXYZ(i, vx * n, vy * n, vz * n);
        }
        mainGeo.computeVertexNormals();
        applyBotanicalVertexShading(mainGeo, 0x1a1513, 0x453931, 0x826f60);
        group.add(new THREE.Mesh(mainGeo, pepperMat));

        const offsets: [number, number, number, number][] = [
          [0.39, -0.22, 0.14, 0.64],
          [-0.36, 0.24, -0.1, 0.54],
          [-0.22, -0.34, 0.22, 0.44],
        ];
        offsets.forEach(([x, y, z, s]) => {
          const b = new THREE.Mesh(mainGeo, pepperMat);
          b.scale.setScalar(s);
          b.position.set(x, y, z);
          b.rotation.set(x * 2, y * 2, z * 2);
          group.add(b);
        });
        break;
      }

      case 'milk': {
        const dropPts = [
          new THREE.Vector2(0.001, -0.45),
          new THREE.Vector2(0.28, -0.35),
          new THREE.Vector2(0.39, -0.1),
          new THREE.Vector2(0.3, 0.18),
          new THREE.Vector2(0.14, 0.42),
          new THREE.Vector2(0.01, 0.64),
        ];
        const dropGeo = new THREE.LatheGeometry(dropPts, 32);
        applyBotanicalVertexShading(dropGeo, 0xe8cfb0, 0xfcf2e3, 0xffffff);

        const milkMat = new THREE.MeshPhysicalMaterial({
          vertexColors: true,
          color: 0xffffff,
          roughness: 0.08,
          metalness: 0.0,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          sheen: 0.9,
          sheenColor: new THREE.Color(0xfff9ee),
        });
        const chaiCreamRibbonMat = new THREE.MeshPhysicalMaterial({
          color: 0xdca96e,
          roughness: 0.14,
          clearcoat: 0.95,
          sheen: 0.75,
        });

        group.add(new THREE.Mesh(dropGeo, milkMat));

        const ribbonCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.46, -0.22, 0.1),
          new THREE.Vector3(-0.22, -0.48, 0.35),
          new THREE.Vector3(0.35, -0.36, 0.26),
          new THREE.Vector3(0.48, 0.14, -0.1),
        ]);
        group.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(ribbonCurve, 24, 0.045, 10, false),
            chaiCreamRibbonMat
          )
        );

        [
          [0.44, 0.2, 0.14, 0.12],
          [-0.4, -0.2, 0.16, 0.09],
          [0.24, -0.48, -0.14, 0.075],
        ].forEach(([px, py, pz, r]) => {
          const pearlMat = new THREE.MeshPhysicalMaterial({
            color: 0xfcf4e8,
            roughness: 0.08,
            clearcoat: 1.0,
          });
          const pearl = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 18), pearlMat);
          pearl.position.set(px, py, pz);
          group.add(pearl);
        });
        break;
      }

      case 'water': {
        const waterMat = new THREE.MeshPhysicalMaterial({
          color: 0xd8eff6,
          roughness: 0.03,
          metalness: 0.1,
          clearcoat: 1.0,
          clearcoatRoughness: 0.02,
          transparent: true,
          opacity: 0.85,
          ior: 1.333,
        });
        const dropPts = [
          new THREE.Vector2(0.001, -0.42),
          new THREE.Vector2(0.27, -0.34),
          new THREE.Vector2(0.35, -0.08),
          new THREE.Vector2(0.24, 0.2),
          new THREE.Vector2(0.1, 0.46),
          new THREE.Vector2(0.01, 0.66),
        ];
        group.add(new THREE.Mesh(new THREE.LatheGeometry(dropPts, 30), waterMat));

        const ripple = new THREE.Mesh(
          new THREE.TorusGeometry(0.55, 0.014, 12, 48),
          new THREE.MeshPhysicalMaterial({
            color: 0xecf9fd,
            roughness: 0.05,
            transparent: true,
            opacity: 0.58,
            clearcoat: 1.0,
          })
        );
        ripple.rotation.x = Math.PI / 2.2;
        ripple.position.y = -0.38;
        group.add(ripple);

        const bubbleMat = new THREE.MeshPhysicalMaterial({
          color: 0xf0fafd,
          roughness: 0.03,
          metalness: 0.12,
          transparent: true,
          opacity: 0.78,
        });
        [
          [-0.38, 0.24, 0.12, 0.1],
          [0.36, -0.18, -0.12, 0.08],
          [0.14, 0.48, 0.16, 0.06],
        ].forEach(([px, py, pz, r]) => {
          const b = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 16), bubbleMat);
          b.position.set(px, py, pz);
          group.add(b);
        });
        break;
      }

      case 'jaggery': {
        const blockGeo = new THREE.DodecahedronGeometry(0.36, 0);
        applyBotanicalVertexShading(blockGeo, 0x6e3109, 0xd4852a, 0xfbd37f);

        const jaggeryMat = new THREE.MeshStandardMaterial({
          map: jaggeryMaps.map,
          bumpMap: jaggeryMaps.bumpMap,
          bumpScale: 0.058,
          roughnessMap: jaggeryMaps.roughnessMap,
          vertexColors: true,
          color: 0xf7dbb0,
          roughness: 0.44,
          metalness: 0.06,
        });
        const darkGudMat = new THREE.MeshStandardMaterial({
          map: jaggeryMaps.map,
          bumpMap: jaggeryMaps.bumpMap,
          bumpScale: 0.048,
          color: 0x8f4312,
          roughness: 0.56,
          metalness: 0.04,
        });
        const crystalMat = new THREE.MeshPhysicalMaterial({
          color: 0xfad384,
          roughness: 0.12,
          metalness: 0.06,
          clearcoat: 0.95,
          clearcoatRoughness: 0.06,
          transparent: true,
          opacity: 0.94,
        });

        const mainBlock = new THREE.Mesh(blockGeo, jaggeryMat);
        mainBlock.scale.set(1.15, 0.92, 1.0);
        mainBlock.rotation.set(0.3, 0.4, 0.2);
        group.add(mainBlock);

        const darkChunk = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.28), darkGudMat);
        darkChunk.position.set(-0.28, -0.2, 0.16);
        darkChunk.rotation.set(0.5, -0.4, 0.3);
        group.add(darkChunk);

        const crystal1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), crystalMat);
        crystal1.position.set(0.36, 0.24, 0.12);
        crystal1.rotation.set(-0.4, 0.2, 0.5);
        group.add(crystal1);

        const crystal2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), crystalMat);
        crystal2.position.set(0.18, -0.34, 0.24);
        group.add(crystal2);
        break;
      }

      case 'star-anise': {
        const armGeo = new THREE.ConeGeometry(0.13, 0.54, 6);
        applyBotanicalVertexShading(armGeo, 0x451a0a, 0x9b4b22, 0xdf915a);
        const podMat = new THREE.MeshStandardMaterial({
          map: starAniseMaps.map,
          bumpMap: starAniseMaps.bumpMap,
          bumpScale: 0.052,
          roughnessMap: starAniseMaps.roughnessMap,
          vertexColors: true,
          color: 0xefc7a3,
          roughness: 0.58,
          metalness: 0.06,
        });
        const seedMat = new THREE.MeshPhysicalMaterial({
          color: 0x3b1709,
          roughness: 0.18,
          clearcoat: 0.85,
        });

        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.14, 16), podMat);
        group.add(hub);

        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          const arm = new THREE.Mesh(armGeo, podMat);
          arm.position.set(Math.cos(ang) * 0.32, 0, Math.sin(ang) * 0.32);
          arm.rotation.z = -Math.PI / 2;
          arm.rotation.y = -ang;
          group.add(arm);

          const seed = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 12), seedMat);
          seed.scale.set(1.25, 0.72, 0.9);
          seed.position.set(Math.cos(ang) * 0.28, 0.07, Math.sin(ang) * 0.28);
          seed.rotation.y = -ang;
          group.add(seed);
        }
        group.rotation.x = 0.55;
        break;
      }

      case 'nutmeg': {
        const nutGeo = new THREE.SphereGeometry(0.32, 24, 24);
        applyBotanicalVertexShading(nutGeo, 0x452212, 0x936245, 0xd8ac88);
        const nutMat = new THREE.MeshStandardMaterial({
          map: nutmegMaps.map,
          bumpMap: nutmegMaps.bumpMap,
          bumpScale: 0.055,
          roughnessMap: nutmegMaps.roughnessMap,
          vertexColors: true,
          color: 0xefd0b6,
          roughness: 0.5,
          metalness: 0.06,
        });
        const maceMat = new THREE.MeshPhysicalMaterial({
          color: 0xd96630,
          roughness: 0.38,
          clearcoat: 0.38,
        });

        const kernel = new THREE.Mesh(nutGeo, nutMat);
        kernel.scale.set(0.86, 1.18, 0.86);
        group.add(kernel);

        for (let m = 0; m < 4; m++) {
          const ang = (m / 4) * Math.PI * 2;
          const strand = new THREE.CatmullRomCurve3([
            new THREE.Vector3(Math.cos(ang) * 0.14, -0.36, Math.sin(ang) * 0.14),
            new THREE.Vector3(Math.cos(ang + 0.5) * 0.34, 0, Math.sin(ang + 0.5) * 0.34),
            new THREE.Vector3(Math.cos(ang + 1.0) * 0.12, 0.36, Math.sin(ang + 1.0) * 0.12),
          ]);
          group.add(new THREE.Mesh(new THREE.TubeGeometry(strand, 16, 0.025, 6, false), maceMat));
        }
        group.rotation.z = 0.25;
        break;
      }

      case 'fennel': {
        const fennelMat = new THREE.MeshStandardMaterial({
          map: fennelMaps.map,
          bumpMap: fennelMaps.bumpMap,
          bumpScale: 0.045,
          roughnessMap: fennelMaps.roughnessMap,
          color: 0xbad080,
          roughness: 0.48,
          metalness: 0.05,
        });
        const ridgeMat = new THREE.MeshStandardMaterial({
          color: 0xece8a5,
          roughness: 0.4,
        });

        const buildSeed = () => {
          const s = new THREE.Group();
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.08, -0.32, 0),
            new THREE.Vector3(0.05, 0, 0),
            new THREE.Vector3(-0.08, 0.32, 0),
          ]);
          s.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.11, 10, false), fennelMat));
          for (let r = 0; r < 4; r++) {
            const a = (r / 4) * Math.PI * 2;
            const rCurve = new THREE.CatmullRomCurve3([
              new THREE.Vector3(-0.08 + Math.cos(a) * 0.08, -0.3, Math.sin(a) * 0.08),
              new THREE.Vector3(0.05 + Math.cos(a) * 0.11, 0, Math.sin(a) * 0.11),
              new THREE.Vector3(-0.08 + Math.cos(a) * 0.08, 0.3, Math.sin(a) * 0.08),
            ]);
            s.add(new THREE.Mesh(new THREE.TubeGeometry(rCurve, 12, 0.015, 5, false), ridgeMat));
          }
          return s;
        };

        const s1 = buildSeed();
        group.add(s1);

        const s2 = buildSeed();
        s2.scale.setScalar(0.84);
        s2.position.set(0.28, -0.1, 0.12);
        s2.rotation.set(0.4, 0.3, -0.45);
        group.add(s2);

        const s3 = buildSeed();
        s3.scale.setScalar(0.76);
        s3.position.set(-0.26, 0.12, -0.12);
        s3.rotation.set(-0.3, 0.5, 0.6);
        group.add(s3);
        break;
      }
    }

    group.scale.setScalar(scale);
    return group;
  };

  const dispose = () => {
    textures.forEach((t) => t.dispose());
  };

  return { textures, dispose, build };
}

export function disposeThreeGroup(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.geometry?.dispose();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        mesh.material?.dispose();
      }
    }
  });
}
