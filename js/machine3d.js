/**
 * TR4NSFORM v2 — Chapter /0.1 Exploded Sovereign Machine
 * ------------------------------------------------------------------
 * Full-viewport interactive Three.js 5-layer exploded machine with:
 *   - 5 procedurally-textured hardware/glass plates on a central spine
 *   - 40 animated light data-packets + architectural floor grid
 *   - damped 360° orbit drag + scroll-linked camera lift
 *   - spring physics [ EXPLODE / COLLAPSE ]
 *   - raycast focus + projected callout leaders + spec-sheet callback
 *   - automatic 2D isometric Canvas fallback if WebGL/Three is blocked
 * ZERO blank hero — never throws.
 */

import Audio from "./audio.js?v=2.2";

const PLATE_W = 4.4;
const PLATE_D = 3.05;
const PLATE_T = 0.27;
const OFFSETS = [2.8, 1.4, 0, -1.4, -2.8];
const PACKET_COUNT = 32;

// Fewer data-packets + lower res on mobile to keep 60fps on phones.
function packetCount() {
  return window.innerWidth <= 820 ? 16 : PACKET_COUNT;
}

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}

// ------------------------------------------------------------------
// Procedural plate top-face textures (drawn to a 1024x720 canvas)
// ------------------------------------------------------------------
function drawLayerTexture(index, w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");

  // Base surface fill per layer.
  const baseFills = [
    (gg) => {
      const grd = gg.createLinearGradient(0, 0, w, h);
      grd.addColorStop(0, "rgba(30,42,52,0.92)");
      grd.addColorStop(1, "rgba(12,18,24,0.92)");
      gg.fillStyle = grd;
      gg.fillRect(0, 0, w, h);
      // high-contrast etched neural circuits (ice cyan + white)
      gg.strokeStyle = "rgba(127,227,255,0.9)";
      gg.lineWidth = 2.2;
      drawCircuit(gg, w, h, 42);
      gg.strokeStyle = "rgba(255,255,255,0.7)";
      gg.lineWidth = 1.1;
      drawCircuit(gg, w, h, 26);
      cornerPins(gg, w, h, "rgba(223,230,238,0.95)");
    },
    (gg) => {
      gg.fillStyle = "#1a1e24";
      gg.fillRect(0, 0, w, h);
      // brushed metal streaks
      for (let y = 0; y < h; y += 6) {
        gg.fillStyle = `rgba(255,255,255,${0.015 + Math.random() * 0.02})`;
        gg.fillRect(0, y, w, 1);
      }
      // perforation holes
      gg.fillStyle = "rgba(0,0,0,0.55)";
      for (let y = 40; y < h - 30; y += 44) {
        for (let x = 36; x < w - 24; x += 44) {
          gg.beginPath();
          gg.arc(x + Math.sin(y) * 6, y, 5, 0, Math.PI * 2);
          gg.fill();
        }
      }
      // thermal vents (right band)
      gg.strokeStyle = "rgba(255,255,255,0.08)";
      gg.lineWidth = 3;
      for (let y = 60; y < h - 40; y += 26) {
        gg.beginPath();
        gg.moveTo(w - 90, y);
        gg.lineTo(w - 34, y);
        gg.stroke();
      }
      // status LEDs
      statusLeds(gg, w, h, "#8A93A6");
      cornerPins(gg, w, h, "rgba(138,147,166,0.85)");
    },
    (gg) => {
      const grd = gg.createLinearGradient(0, 0, w, h);
      grd.addColorStop(0, "rgba(20,26,38,0.88)");
      grd.addColorStop(1, "rgba(8,10,16,0.88)");
      gg.fillStyle = grd;
      gg.fillRect(0, 0, w, h);
      // optical lanes — cyan + warm amber fiber bus
      gg.strokeStyle = "rgba(86,204,242,0.9)";
      gg.lineWidth = 5;
      for (let i = 0; i < 7; i++) {
        const y = 70 + i * 88;
        gg.beginPath();
        gg.moveTo(0, y);
        gg.lineTo(w * 0.4, y);
        gg.lineTo(w * 0.62, y + 40);
        gg.lineTo(w, y + 40);
        gg.stroke();
      }
      gg.strokeStyle = "rgba(232,155,60,0.9)";
      gg.lineWidth = 3;
      for (let i = 0; i < 7; i++) {
        const y = 114 + i * 88;
        gg.beginPath();
        gg.moveTo(0, y);
        gg.lineTo(w * 0.34, y);
        gg.lineTo(w * 0.5, y - 44);
        gg.lineTo(w, y - 44);
        gg.stroke();
      }
      // glowing bus nodes
      gg.fillStyle = "rgba(86,204,242,1)";
      for (let i = 0; i < 7; i++) {
        const y = 70 + i * 88;
        gg.beginPath();
        gg.arc(w * 0.4, y, 5, 0, Math.PI * 2);
        gg.fill();
      }
      gg.fillStyle = "rgba(232,155,60,1)";
      for (let i = 0; i < 7; i++) {
        const y = 114 + i * 88;
        gg.beginPath();
        gg.arc(w * 0.5, y - 44, 5, 0, Math.PI * 2);
        gg.fill();
      }
      cornerPins(gg, w, h, "rgba(159,216,255,0.9)");
    },
    (gg) => {
      gg.fillStyle = "#232830";
      gg.fillRect(0, 0, w, h);
      // recessed obsidian bay
      gg.fillStyle = "#0c0e12";
      gg.fillRect(40, 96, w - 80, h - 176);
      gg.strokeStyle = "rgba(0,0,0,0.5)";
      gg.lineWidth = 2;
      gg.strokeRect(40, 96, w - 80, h - 176);
      // machined channels
      gg.strokeStyle = "rgba(255,255,255,0.07)";
      gg.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const y = 118 + i * 130;
        gg.strokeRect(56, y, w - 112, 74);
      }
      // gold-brass contact traces
      gg.strokeStyle = "rgba(240,192,96,0.85)";
      gg.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        const y = 126 + i * 130;
        gg.beginPath();
        gg.moveTo(66, y);
        gg.lineTo(w - 66, y);
        gg.stroke();
      }
      // silver hairline traces
      gg.strokeStyle = "rgba(220,226,234,0.35)";
      gg.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        const y = 142 + i * 130;
        gg.beginPath();
        gg.moveTo(66, y);
        gg.lineTo(w - 66, y);
        gg.stroke();
      }
      // registry marks
      gg.fillStyle = "rgba(240,192,96,0.9)";
      gg.font = "600 32px 'IBM Plex Mono', monospace";
      gg.fillText("CHE-311.324.141", 60, 62);
      cornerPins(gg, w, h, "rgba(201,210,220,0.9)");
    },
    (gg) => {
      gg.fillStyle = "#101318";
      gg.fillRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      // fine silver engraved concentric mandala
      gg.strokeStyle = "rgba(192,198,208,0.3)";
      gg.lineWidth = 1.5;
      for (let r = 60; r < 400; r += 52) {
        gg.beginPath();
        gg.arc(cx, cy, r, 0, Math.PI * 2);
        gg.stroke();
      }
      gg.strokeStyle = "rgba(192,198,208,0.48)";
      gg.lineWidth = 1.5;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
        gg.beginPath();
        gg.moveTo(cx, cy);
        gg.lineTo(cx + Math.cos(a) * 380, cy + Math.sin(a) * 380);
        gg.stroke();
      }
      gg.fillStyle = "rgba(192,198,208,0.85)";
      gg.beginPath();
      gg.arc(cx, cy, 12, 0, Math.PI * 2);
      gg.fill();
      gg.strokeStyle = "rgba(192,198,208,0.6)";
      gg.lineWidth = 1;
      gg.beginPath();
      gg.arc(cx, cy, 150, 0, Math.PI * 2);
      gg.stroke();
      cornerPins(gg, w, h, "rgba(139,147,163,0.9)");
    },
  ];

  baseFills[index](g);
  return c;
}

function drawCircuit(gg, w, h, seed) {
  const rng = mulberry(seed);
  for (let i = 0; i < 9; i++) {
    let x = rng() * w;
    let y = rng() * h;
    gg.beginPath();
    gg.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      const dx = (rng() - 0.5) * 220;
      const dy = (rng() - 0.5) * 160;
      gg.lineTo(x + dx, y);
      gg.lineTo(x + dx, y + dy);
      x += dx;
      y += dy;
    }
    gg.stroke();
  }
}

function mulberry(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cornerPins(gg, w, h, color) {
  gg.fillStyle = color;
  const s = 14;
  const m = 34;
  const pts = [
    [m, m],
    [w - m - s, m],
    [m, h - m - s],
    [w - m - s, h - m - s],
  ];
  for (const [x, y] of pts) {
    gg.fillRect(x, y, s, s);
  }
}

function statusLeds(gg, w, h, color) {
  for (let i = 0; i < 4; i++) {
    gg.fillStyle = color;
    gg.beginPath();
    gg.arc(70 + i * 34, h - 46, 5, 0, Math.PI * 2);
    gg.fill();
    gg.fillStyle = "rgba(255,255,255,0.55)";
    gg.beginPath();
    gg.arc(70 + i * 34, h - 46, 2, 0, Math.PI * 2);
    gg.fill();
  }
}

// ------------------------------------------------------------------
// Shared controller state
// ------------------------------------------------------------------
function isCoarsePointer() {
  try {
    return window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 820;
  } catch (e) {
    return false;
  }
}

function createState() {
  return {
    focus: -1,
    focusTarget: -1,
    focusY: 0,
    focusYTarget: 0,
    explode: 1,
    explodeTarget: 1,
    explodeVel: 0,
    theta: -0.55,
    phi: 1.04,
    radius: 11.2,
    thetaTarget: -0.55,
    phiTarget: 1.04,
    radiusTarget: 11.2,
    lookX: -0.9,
    framed: false,
    mode: null,
    scroll: 0,
    width: 0,
    height: 0,
    plates: [],
    packets: [],
    dragging: false,
    lastX: 0,
    lastY: 0,
    startX: 0,
    startY: 0,
    moved: 0,
    gestureAxis: null, // null | 'orbit' | 'scroll'
    coarse: false,
    hovered: -1,
    lastInteract: 0,
    clock: null,
  };
}

// ------------------------------------------------------------------
// Three.js implementation
// ------------------------------------------------------------------
function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) {
    return false;
  }
}

// Procedural studio environment (softbox + cool/warm rim + front fill)
// so brushed titanium and steel metals gleam instead of reading flat.
function buildStudioEnv(renderer, THREE) {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const panel = (color, w, h, pos, rot) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
      );
      m.position.copy(pos);
      m.rotation.copy(rot);
      envScene.add(m);
    };
    // overhead softbox
    panel(0xffffff, 9, 7, new THREE.Vector3(0, 6, 0), new THREE.Euler(-Math.PI / 2, 0, 0));
    // cool rim (left)
    panel(0x9fd8ff, 7, 5, new THREE.Vector3(-7, 2, 0), new THREE.Euler(0, Math.PI / 2, 0));
    // warm rim (right)
    panel(0xffc9a0, 7, 5, new THREE.Vector3(7, 1, 0), new THREE.Euler(0, -Math.PI / 2, 0));
    // front fill
    panel(0xdfe8f2, 6, 5, new THREE.Vector3(0, 2, 7), new THREE.Euler(Math.PI, 0, 0));
    // back kick
    panel(0x3a4654, 6, 5, new THREE.Vector3(0, 2, -7), new THREE.Euler(0, 0, 0));
    const rt = pmrem.fromScene(envScene, 0.06);
    pmrem.dispose();
    return rt.texture;
  } catch (e) {
    return null;
  }
}

// Build a single precision-machined plate: base slab + crisp edge lines +
// per-layer real 3D hardware details (bolts, LEDs, lattice, collar, fins).
function buildPlate(THREE, def, i) {
  const group = new THREE.Group();
  group.userData.index = i;

  const texCanvas = drawLayerTexture(i, 512, 360);
  const tex = new THREE.CanvasTexture(texCanvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const common = {
    roughness: def.roughness,
    metalness: def.metalness,
    transparent: def.transparent,
    opacity: def.opacity,
    emissive: new THREE.Color(def.emissive),
  };
  const topMat = new THREE.MeshStandardMaterial({
    ...common,
    map: tex,
    emissiveMap: tex,
    emissiveIntensity: def.baseEmissive ?? 0.12,
  });
  const sideMat = new THREE.MeshStandardMaterial({
    ...common,
    color: def.sideColor,
    emissiveIntensity: 0.02,
  });

  const geo = new THREE.BoxGeometry(PLATE_W, PLATE_T, PLATE_D);
  const mesh = new THREE.Mesh(geo, [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
  mesh.userData.index = i;
  group.add(mesh);

  // crisp silver-white chamfered edge lines
  const edges = new THREE.EdgesGeometry(geo);
  const edgeMat = new THREE.LineBasicMaterial({
    color: def.edge,
    transparent: true,
    opacity: def.transparent ? 0.55 : 0.8,
  });
  const edgeLines = new THREE.LineSegments(edges, edgeMat);
  group.add(edgeLines);

  const brightMetal = new THREE.MeshStandardMaterial({ color: 0xd7dde4, roughness: 0.3, metalness: 0.92 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x14181d, roughness: 0.5, metalness: 0.55 });

  if (i === 0) {
    // 4 real metallic corner standoff bolts
    const boltGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.2, 12);
    const corners = [
      [-PLATE_W / 2 + 0.3, PLATE_D / 2 - 0.3],
      [PLATE_W / 2 - 0.3, PLATE_D / 2 - 0.3],
      [PLATE_W / 2 - 0.3, -PLATE_D / 2 + 0.3],
      [-PLATE_W / 2 + 0.3, -PLATE_D / 2 + 0.3],
    ];
    corners.forEach(([x, z]) => {
      const b = new THREE.Mesh(boltGeo, brightMetal);
      b.position.set(x, PLATE_T / 2 + 0.06, z);
      group.add(b);
    });
  } else if (i === 1) {
    // 4 glowing emerald LEDs along the front lip
    const ledGeo = new THREE.SphereGeometry(0.05, 10, 10);
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x00c48c,
      emissive: 0x00c48c,
      emissiveIntensity: 2.4,
      roughness: 0.3,
      metalness: 0.1,
    });
    for (let k = 0; k < 4; k++) {
      const led = new THREE.Mesh(ledGeo, ledMat);
      led.position.set(-1.5 + k * 1.0, -PLATE_T / 2 + 0.02, PLATE_D / 2 + 0.02);
      group.add(led);
    }
  } else if (i === 2) {
    // inner glowing wireframe lattice + inner point lights
    const innerGeo = new THREE.BoxGeometry(PLATE_W * 0.86, PLATE_T, PLATE_D * 0.86);
    const innerEdges = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({ color: 0x56ccf2, transparent: true, opacity: 0.5 });
    group.add(new THREE.LineSegments(innerEdges, innerMat));

    const cool = new THREE.PointLight(0x56ccf2, 2.6, 3.8, 2);
    cool.position.set(0, 0, 0);
    group.add(cool);
    const warm = new THREE.PointLight(0xe89b3c, 1.4, 2.8, 2);
    warm.position.set(0, 0, 0);
    group.add(warm);
  } else if (i === 3) {
    // raised outer bezel collar (4 perimeter frame bars)
    const barH = 0.16;
    const barW = 0.18;
    const barMat = new THREE.MeshStandardMaterial({ color: 0x2c333c, roughness: 0.28, metalness: 0.85 });
    const fbGeo = new THREE.BoxGeometry(PLATE_W, barH, barW);
    const lrGeo = new THREE.BoxGeometry(barW, barH, PLATE_D);
    const y = PLATE_T / 2 + barH / 2;
    const front = new THREE.Mesh(fbGeo, barMat);
    front.position.set(0, y, PLATE_D / 2 - barW / 2);
    group.add(front);
    const back = front.clone();
    back.position.z = -PLATE_D / 2 + barW / 2;
    group.add(back);
    const left = new THREE.Mesh(lrGeo, barMat);
    left.position.set(-PLATE_W / 2 + barW / 2, y, 0);
    group.add(left);
    const right = left.clone();
    right.position.x = PLATE_W / 2 - barW / 2;
    group.add(right);
  } else if (i === 4) {
    // real 3D heatsink fins along front + side edges
    const finMat = new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.5, metalness: 0.5 });
    const finGeo = new THREE.BoxGeometry(0.13, PLATE_T * 1.1, 0.13);
    for (let k = 0; k < 7; k++) {
      const fin = new THREE.Mesh(finGeo, finMat);
      fin.position.set(-PLATE_W / 2 + 0.55 + k * ((PLATE_W - 0.5) / 6), 0, PLATE_D / 2 - 0.1);
      group.add(fin);
    }
    const sideFinGeo = new THREE.BoxGeometry(0.13, PLATE_T * 1.1, 0.13);
    for (const sx of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const fin = new THREE.Mesh(sideFinGeo, finMat);
        fin.position.set(sx * (PLATE_W / 2 - 0.1), 0, -PLATE_D / 2 + 0.8 + k * 1.0);
        group.add(fin);
      }
    }
  }

  return { group, mesh, topMat, sideMat };
}

function buildThree(THREE, el, state, opts) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 820 ? 1.25 : 1.5));
  renderer.setClearColor(0x000000, 0);
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05060a, 0.012);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, state.radius);

  // Environment (studio reflections for clean metal gleam) — desktop only.
  // PMREM shader bake is expensive; mobile uses crisp key/rim lights instead.
  if (window.innerWidth > 820) {
    const envTex = buildStudioEnv(renderer, THREE);
    if (envTex) {
      scene.environment = envTex;
      if ("environmentIntensity" in scene) scene.environmentIntensity = 1.0;
    }
  }

  // Lights — bright overhead softbox + cool/warm rim.
  scene.add(new THREE.HemisphereLight(0x9fb4d0, 0x080a0e, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(6, 10, 7);
  scene.add(key);
  const rimCool = new THREE.DirectionalLight(0x7fd0ff, 1.5);
  rimCool.position.set(-8, 2, -4);
  scene.add(rimCool);
  const rimWarm = new THREE.DirectionalLight(0xffb98a, 1.2);
  rimWarm.position.set(7, -1, -6);
  scene.add(rimWarm);
  const fill = new THREE.DirectionalLight(0xe6edf5, 0.5);
  fill.position.set(0, 1, 8);
  scene.add(fill);

  // Floor grid
  const grid = new THREE.GridHelper(40, 60, 0x27303f, 0x10151d);
  grid.position.y = -4.1;
  scene.add(grid);

  const group = new THREE.Group();
  scene.add(group);

  // Spine
  const spineMat = new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.55 });
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 8, 12), spineMat);
  group.add(spine);
  const spineGlow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 8, 12),
    new THREE.MeshBasicMaterial({ color: 0x4fc3ff, transparent: true, opacity: 0.12 })
  );
  group.add(spineGlow);

  // Plates
  const plateDefs = LAYER_META();
  state.plates = [];
  plateDefs.forEach((def, i) => {
    const plate = buildPlate(THREE, def, i);
    group.add(plate.group);
    state.plates.push({
      group: plate.group,
      mesh: plate.mesh,
      topMat: plate.topMat,
      sideMat: plate.sideMat,
      index: i,
      accent: def.emissive,
      baseEmissive: def.baseEmissive ?? 0.12,
    });
  });

  // Data packets
  const nPackets = packetCount();
  for (let i = 0; i < nPackets; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 8, 8),
      new THREE.MeshBasicMaterial({ color: dir > 0 ? 0x7fe3ff : 0xffb27f })
    );
    p.userData = { p: Math.random(), dir, speed: 0.12 + Math.random() * 0.22 };
    group.add(p);
    state.packets.push(p);
  }

  // Raycaster
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function resize() {
    const rect = el.getBoundingClientRect();
    const w = rect.width || 1;
    const h = rect.height || 1;
    state.width = w;
    state.height = h;
    state.coarse = isCoarsePointer();
    dom.style.touchAction = state.coarse ? "pan-y" : "none";
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Hero framing: desktop uses a 3-column grid (left copy | open center | right callouts),
    // so place the machine cleanly in the open center window with air on both sides.
    // On mobile the mount is a compact 280px box — pull camera back slightly so all 5 layers breathe.
    const xl = w >= 1360;
    const wide = w >= 1024;
    const mobile = w <= 820;
    const mode = mobile ? "mobile" : xl ? "xl" : wide ? "wide" : "mid";
    state.lookX = wide ? -0.35 : 0;
    if (!state.framed || state.mode !== mode) {
      state.framed = true;
      state.mode = mode;
      if (mobile) {
        state.radius = state.radiusTarget = 13.5;
        state.phi = state.phiTarget = 1.03;
        state.theta = state.thetaTarget = -0.55;
      } else if (xl) {
        state.radius = state.radiusTarget = 14.5;
        state.phi = state.phiTarget = 1.04;
        state.theta = state.thetaTarget = -0.48;
      } else if (wide) {
        state.radius = state.radiusTarget = 15.6;
        state.phi = state.phiTarget = 1.04;
        state.theta = state.thetaTarget = -0.48;
      } else {
        state.radius = state.radiusTarget = 15.8;
        state.phi = state.phiTarget = 1.06;
        state.theta = state.thetaTarget = -0.52;
      }
    }
    if (opts.onResize) opts.onResize(w, h);
  }

  function applyCamera() {
    const s = state;
    const targetY = 0.4 + s.scroll * 0.6 + s.focusY * 0.62;
    const px = s.radius * Math.sin(s.phi) * Math.sin(s.theta);
    const py = s.radius * Math.cos(s.phi);
    const pz = s.radius * Math.sin(s.phi) * Math.cos(s.theta);
    camera.position.set(px, py + targetY, pz);
    camera.lookAt(s.lookX, targetY, 0);
  }

  function plateY(i, explode) {
    const collapsed = (2 - i) * PLATE_T;
    return lerp(collapsed, OFFSETS[i], explode);
  }

  function stackSpan(explode) {
    return Math.abs(OFFSETS[0]) * 2 * explode + PLATE_T;
  }

  // Viewport-gated rendering — pause the rAF loop entirely when /0.1 is
  // off-screen or the tab is hidden, so we never burn GPU/CPU reading /0.2–/0.5.
  let running = true;
  let inView = true;
  let tabVisible = !document.hidden;
  function setRunning(v) {
    if (v === running) return;
    running = v;
    if (running) {
      lastT = performance.now();
      requestAnimationFrame(tick);
    }
  }
  function updateRunState() {
    setRunning(inView && tabVisible);
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (inView = e.isIntersecting));
        updateRunState();
      },
      { threshold: 0 }
    );
    io.observe(el);
  }
  function onVisibility() {
    tabVisible = !document.hidden;
    updateRunState();
  }
  document.addEventListener("visibilitychange", onVisibility);

  let lastT = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const s = state;
    const t = now / 1000;

    // spring physics for explode
    const k = 120;
    const damp = 16;
    const accel = (s.explodeTarget - s.explode) * k - s.explodeVel * damp;
    s.explodeVel += accel * dt;
    s.explode += s.explodeVel * dt;
    s.explode = clamp(s.explode, 0, 1);

    // subtle organic idle drift (pauses 4s after user interaction)
    if (!s.dragging && s.focusTarget < 0 && now - s.lastInteract > 4000) {
      s.thetaTarget += dt * 0.045;
    }

    // damped orbit
    s.theta += (s.thetaTarget - s.theta) * Math.min(1, dt * 10);
    s.phi += (s.phiTarget - s.phi) * Math.min(1, dt * 10);
    s.radius += (s.radiusTarget - s.radius) * Math.min(1, dt * 8);
    s.focus += (s.focusTarget - s.focus) * Math.min(1, dt * 12);

    // cinematic focus framing — ease camera elevation toward focused plate
    const focusedIdx = Math.round(s.focus);
    s.focusYTarget = s.focusTarget >= 0 ? plateY(focusedIdx, s.explode) : 0;
    s.focusY += (s.focusYTarget - s.focusY) * Math.min(1, dt * 10);

    // plates — phase-shifted breathing + hover micro-lift + focus emissive
    state.plates.forEach((pl) => {
      const i = pl.index;
      const breath = Math.sin(t * 1.1 + i * 0.85) * 0.035;
      const hovered = s.hovered === i && s.hovered >= 0;
      const hoverLift = hovered ? 0.07 : 0;
      pl.group.position.y = plateY(i, s.explode) + breath + hoverLift;
      const focused = i === focusedIdx && s.focusTarget >= 0;
      const dim = s.focusTarget >= 0 && !focused;
      const baseEm = pl.baseEmissive ?? 0.12;
      let targetEm = dim ? 0.02 : baseEm;
      if (focused) targetEm = 0.62;
      else if (hovered) targetEm = baseEm + 0.18;
      pl.topMat.emissiveIntensity = lerp(pl.topMat.emissiveIntensity, targetEm, Math.min(1, dt * 10));
      pl.sideMat.emissiveIntensity = lerp(pl.sideMat.emissiveIntensity, focused ? 0.18 : dim ? 0.005 : 0.02, Math.min(1, dt * 10));
      pl.group.scale.setScalar(lerp(pl.group.scale.x, focused ? 1.03 : 1, Math.min(1, dt * 10)));
    });

    // spine
    const span = stackSpan(s.explode);
    spine.scale.y = span / 8;
    spineGlow.scale.y = span / 8;

    // packets
    const top = span / 2 - 0.1;
    const bottom = -span / 2 + 0.1;
    state.packets.forEach((p) => {
      let pos = p.userData.p + t * p.userData.speed * p.userData.dir;
      pos = ((pos % 1) + 1) % 1;
      p.position.y = lerp(bottom, top, pos);
      p.position.x = Math.sin(pos * Math.PI * 8) * 0.02;
      p.position.z = Math.cos(pos * Math.PI * 6) * 0.02;
      p.material.opacity = 0.4 + 0.6 * Math.sin(pos * Math.PI);
    });

    applyCamera();
    renderer.render(scene, camera);
    if (running) requestAnimationFrame(tick);
  }

  // Interactions
  function updateCursor() {
    if (state.coarse) {
      dom.style.cursor = "";
      return;
    }
    if (state.dragging) dom.style.cursor = "grabbing";
    else if (state.hovered >= 0) dom.style.cursor = "pointer";
    else dom.style.cursor = "grab";
  }

  function onDown(e) {
    const x = e.clientX || 0;
    const y = e.clientY || 0;
    state.lastX = x;
    state.lastY = y;
    state.startX = x;
    state.startY = y;
    state.moved = 0;
    state.gestureAxis = null;
    // Fine pointer (mouse): orbit immediately. Coarse pointer (touch): defer
    // to axis-lock so vertical swipes always scroll the page natively.
    state.dragging = !state.coarse;
    state.lastInteract = performance.now();
    updateCursor();
  }
  function onMove(e) {
    if (state.coarse) {
      const x = e.clientX || 0;
      const y = e.clientY || 0;
      if (!state.dragging && state.gestureAxis !== "scroll") {
        const tdx = x - state.startX;
        const tdy = y - state.startY;
        if (Math.abs(tdx) + Math.abs(tdy) > 6) {
          if (Math.abs(tdx) > Math.abs(tdy) * 1.15) {
            state.gestureAxis = "orbit";
            state.dragging = true;
            state.lastX = x;
            state.lastY = y;
            updateCursor();
            return;
          } else {
            state.gestureAxis = "scroll";
            state.dragging = false;
            return; // release to native scroll
          }
        }
        return;
      }
      if (!state.dragging) return;
    }
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.moved += Math.abs(dx) + Math.abs(dy);
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.lastInteract = performance.now();
    state.thetaTarget += dx * 0.008;
    state.phiTarget = clamp(state.phiTarget - dy * 0.006, 0.35, 1.55);
  }
  function onUp(e) {
    state.dragging = false;
    state.lastInteract = performance.now();
    if (state.gestureAxis !== "scroll" && state.moved < 6) {
      pick(e);
    }
    state.gestureAxis = null;
    updateCursor();
  }
  function pick(e) {
    const rect = el.getBoundingClientRect();
    const x = e.clientX !== undefined ? e.clientX : e.touches && e.touches[0].clientX;
    const y = e.clientY !== undefined ? e.clientY : e.touches && e.touches[0].clientY;
    if (x === undefined) return;
    pointer.x = ((x - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((y - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const meshes = state.plates.map((p) => p.mesh);
    const hits = raycaster.intersectObjects(meshes, false);
    if (hits.length) {
      const idx = hits[0].object.userData.index;
      focus(idx);
    }
  }
  function onHover(e) {
    if (state.coarse || state.dragging) return;
    const rect = el.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const meshes = state.plates.map((p) => p.mesh);
    const hits = raycaster.intersectObjects(meshes, false);
    const idx = hits.length ? hits[0].object.userData.index : -1;
    if (idx !== state.hovered) {
      state.hovered = idx;
      updateCursor();
      if (idx >= 0) Audio.detent();
    }
  }
  function onWheel(e) {
    // Never hijack page scroll on hover — only zoom the machine with Ctrl/Alt.
    if (!e.ctrlKey && !e.altKey) return;
    e.preventDefault();
    state.radiusTarget = clamp(state.radiusTarget + e.deltaY * 0.004, 6.5, 16);
    state.lastInteract = performance.now();
  }
  function focus(idx) {
    if (idx < 0 || idx > 4) return;
    state.focusTarget = state.focusTarget === idx ? -1 : idx;
    state.lastInteract = performance.now();
    if (state.focusTarget >= 0) {
      Audio.click();
      Audio.haptic("tap");
    } else {
      Audio.haptic("tap");
    }
    if (opts.onFocus) opts.onFocus(state.focusTarget);
  }

  const dom = renderer.domElement;
  dom.style.display = "block";
  dom.style.touchAction = state.coarse ? "pan-y" : "none";
  dom.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  dom.addEventListener("pointermove", onHover);
  dom.addEventListener("pointerleave", () => {
    state.hovered = -1;
    updateCursor();
  });
  dom.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("resize", resize);
  updateCursor();

  resize();
  requestAnimationFrame(tick);

  return {
    fallback: false,
    focus,
    isPaused() {
      return !running;
    },
    setExplode(v) {
      state.explodeTarget = clamp(v, 0, 1);
    },
    toggleExplode() {
      const target = state.explodeTarget > 0.5 ? 0 : 1;
      state.explodeTarget = target;
      state.lastInteract = performance.now();
      if (target === 0) Audio.collapse();
      else Audio.explode();
      Audio.haptic("snap");
      return target;
    },
    isExploded() {
      return state.explodeTarget > 0.5;
    },
    setScroll(v) {
      state.scroll = v;
    },
    projectPlate(i) {
      const pl = state.plates[i];
      if (!pl) return null;
      const v = new THREE.Vector3(PLATE_W / 2, pl.group.position.y, PLATE_D / 2);
      v.project(camera);
      const rect = el.getBoundingClientRect();
      return {
        x: rect.left + ((v.x + 1) / 2) * rect.width,
        y: rect.top + ((1 - v.y) / 2) * rect.height,
        inFront: v.z < 1,
      };
    },
    getPlates() {
      return state.plates;
    },
    dispose() {
      cancelAnimationFrame(tick && tick._id);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointermove", onHover);
      dom.removeEventListener("pointerleave", () => {});
      dom.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    },
  };
}

// ------------------------------------------------------------------
// 2D isometric Canvas fallback
// ------------------------------------------------------------------
function buildCanvas2D(el, state, opts) {
  const canvas = document.createElement("canvas");
  canvas.style.display = "block";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  el.appendChild(canvas);
  const g = canvas.getContext("2d");

  const meta = LAYER_META();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = el.getBoundingClientRect();
    state.width = rect.width || 1;
    state.height = rect.height || 1;
    canvas.width = state.width * dpr;
    canvas.height = state.height * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (opts.onResize) opts.onResize(state.width, state.height);
  }

  // iso projection: world (x,y,z) -> screen, yaw around vertical axis.
  function project(wx, wy, wz) {
    const c = Math.cos(state.theta);
    const s = Math.sin(state.theta);
    const xr = wx * c - wz * s;
    const zr = wx * s + wz * c;
    const scale = Math.min(state.width, state.height) * 0.16;
    const cx = state.width * (state.width >= 1024 ? 0.57 : 0.5);
    const cy = state.height / 2 + 10;
    const px = cx + (xr * 1.0) * scale;
    const py = cy - (wy * 1.0) * scale + (zr * 0.52) * scale;
    return { x: px, y: py, zr };
  }

  function plateY(i, explode) {
    const collapsed = (2 - i) * PLATE_T;
    return lerp(collapsed, OFFSETS[i], explode);
  }

  function drawPlate(i, explode) {
    const wy = plateY(i, explode);
    const halfW = PLATE_W / 2;
    const halfD = PLATE_D / 2;
    // corners in world space (top face)
    const cTop = [
      [-halfW, wy + PLATE_T / 2, -halfD],
      [halfW, wy + PLATE_T / 2, -halfD],
      [halfW, wy + PLATE_T / 2, halfD],
      [-halfW, wy + PLATE_T / 2, halfD],
    ].map((p) => project(p[0], p[1], p[2]));
    const cBot = [
      [-halfW, wy - PLATE_T / 2, -halfD],
      [halfW, wy - PLATE_T / 2, -halfD],
      [halfW, wy - PLATE_T / 2, halfD],
      [-halfW, wy - PLATE_T / 2, halfD],
    ].map((p) => project(p[0], p[1], p[2]));

    const focused = i === Math.round(state.focus) && state.focusTarget >= 0;
    const dim = state.focusTarget >= 0 && !focused;
    const alpha = dim ? 0.45 : 1;

    // top face
    g.globalAlpha = alpha;
    g.fillStyle = meta[i].faceTop;
    poly(cTop);
    // left face
    g.fillStyle = shade(meta[i].faceTop, -28);
    poly([cTop[0], cTop[3], cBot[3], cBot[0]]);
    // right face
    g.fillStyle = shade(meta[i].faceTop, -14);
    poly([cTop[3], cTop[2], cBot[2], cBot[3]]);
    // hairline stroke
    g.strokeStyle = focused ? meta[i].accent : "rgba(255,255,255,0.14)";
    g.lineWidth = focused ? 1.5 : 1;
    g.beginPath();
    g.moveTo(cTop[0].x, cTop[0].y);
    cTop.slice(1).forEach((p) => g.lineTo(p.x, p.y));
    g.closePath();
    g.stroke();
    if (focused) {
      g.strokeStyle = meta[i].accent;
      g.setLineDash([4, 4]);
      g.stroke();
      g.setLineDash([]);
    }
    // index label
    g.fillStyle = "rgba(255,255,255,0.85)";
    g.font = "500 13px 'IBM Plex Mono', monospace";
    g.textAlign = "left";
    g.fillText("0" + (i + 1), cTop[0].x + 8, cTop[0].y - 6);
    g.globalAlpha = 1;

    // return top-face polygon for hit testing
    return { poly: cTop, y: wy };
  }

  function poly(pts) {
    g.beginPath();
    g.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
    g.closePath();
    g.fill();
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255;
    let gr = (n >> 8) & 255;
    let b = n & 255;
    r = clamp(r + amt, 0, 255);
    gr = clamp(gr + amt, 0, 255);
    b = clamp(b + amt, 0, 255);
    return `rgb(${r},${gr},${b})`;
  }

  let lastT = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const s = state;

    const k = 120;
    const damp = 16;
    s.explodeVel += (s.explodeTarget - s.explode) * k * dt - s.explodeVel * damp * dt;
    s.explode += s.explodeVel * dt;
    s.explode = clamp(s.explode, 0, 1);

    s.theta += (s.thetaTarget - s.theta) * Math.min(1, dt * 10);
    s.focus += (s.focusTarget - s.focus) * Math.min(1, dt * 12);

    // background
    g.clearRect(0, 0, state.width, state.height);
    const bg = g.createRadialGradient(state.width / 2, state.height / 2, 40, state.width / 2, state.height / 2, Math.max(state.width, state.height) * 0.7);
    bg.addColorStop(0, "rgba(16,22,32,0.0)");
    bg.addColorStop(1, "rgba(5,6,10,0.0)");
    g.fillStyle = bg;
    g.fillRect(0, 0, state.width, state.height);

    // floor grid
    g.strokeStyle = "rgba(80,95,120,0.10)";
    g.lineWidth = 1;
    for (let i = -6; i <= 6; i++) {
      const a = project(i * 1.4, -4.15, -6);
      const b = project(i * 1.4, -4.15, 6);
      line(a, b);
      const c = project(-6, -4.15, i * 1.4);
      const d = project(6, -4.15, i * 1.4);
      line(c, d);
    }

    // spine + packets
    const span = Math.abs(OFFSETS[0]) * 2 * s.explode + PLATE_T;
    const top = span / 2;
    const bottom = -span / 2;
    const spTop = project(0, top, 0);
    const spBot = project(0, bottom, 0);
    g.strokeStyle = "rgba(127,216,255,0.5)";
    g.lineWidth = 2;
    line(spTop, spBot);
    const t = now / 1000;
    const nPackets = packetCount();
    for (let i = 0; i < nPackets; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      let pos = (i / nPackets + t * (0.12 + ((i * 37) % 10) / 40) * dir) % 1;
      pos = ((pos % 1) + 1) % 1;
      const p = project(0, lerp(bottom, top, pos), 0);
      g.fillStyle = dir > 0 ? "rgba(127,227,255,0.8)" : "rgba(255,178,127,0.8)";
      g.beginPath();
      g.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
      g.fill();
    }

    // plates (draw bottom-first for correct overlap)
    state.plates = [];
    const drawn = [];
    for (let i = 4; i >= 0; i--) {
      drawn.push({ i, face: drawPlate(i, s.explode) });
    }
    drawn.reverse(); // top plate drawn last
    state.plates = drawn.map((d) => ({ index: d.i, face: d.face, y: d.face.y }));
    state.plates.sort((a, b) => a.index - b.index);

    requestAnimationFrame(tick);
  }

  function line(a, b) {
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.stroke();
  }

  function pointInPoly(x, y, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x;
      const yi = pts[i].y;
      const xj = pts[j].x;
      const yj = pts[j].y;
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  function pick(x, y) {
    // top plate first
    const sorted = [...state.plates].sort((a, b) => a.y - b.y);
    for (const p of sorted) {
      if (p.face && pointInPoly(x, y, p.face.poly)) {
        focus(p.index);
        return;
      }
    }
  }

  function onDown(e) {
    const x = e.clientX || 0;
    const y = e.clientY || 0;
    state.lastX = x;
    state.lastY = y;
    state.startX = x;
    state.startY = y;
    state.moved = 0;
    state.gestureAxis = null;
    state.dragging = !state.coarse;
    state.lastInteract = performance.now();
  }
  function onMove(e) {
    if (state.coarse) {
      const x = e.clientX || 0;
      const y = e.clientY || 0;
      if (!state.dragging && state.gestureAxis !== "scroll") {
        const tdx = x - state.startX;
        const tdy = y - state.startY;
        if (Math.abs(tdx) + Math.abs(tdy) > 6) {
          if (Math.abs(tdx) > Math.abs(tdy) * 1.15) {
            state.gestureAxis = "orbit";
            state.dragging = true;
            state.lastX = x;
            return;
          } else {
            state.gestureAxis = "scroll";
            state.dragging = false;
            return;
          }
        }
        return;
      }
      if (!state.dragging) return;
    }
    if (!state.dragging) return;
    const x = e.clientX || state.lastX;
    const dx = x - state.lastX;
    state.moved += Math.abs(dx);
    state.lastX = x;
    state.lastInteract = performance.now();
    state.thetaTarget += dx * 0.01;
  }
  function onUp(e) {
    state.dragging = false;
    state.lastInteract = performance.now();
    const x = e.clientX !== undefined ? e.clientX : e.touches && e.touches[0].clientX;
    const y = e.clientY !== undefined ? e.clientY : e.touches && e.touches[0].clientY;
    if (state.gestureAxis !== "scroll" && state.moved < 6 && x !== undefined) {
      const rect = el.getBoundingClientRect();
      pick(x - rect.left, y - rect.top);
    }
    state.gestureAxis = null;
  }
  function focus(idx) {
    if (idx < 0 || idx > 4) return;
    state.focusTarget = state.focusTarget === idx ? -1 : idx;
    state.lastInteract = performance.now();
    Audio.haptic("tap");
    if (state.focusTarget >= 0) Audio.click();
    if (opts.onFocus) opts.onFocus(state.focusTarget);
  }

  state.coarse = isCoarsePointer();
  canvas.style.touchAction = state.coarse ? "pan-y" : "none";
  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("resize", resize);

  resize();
  requestAnimationFrame(tick);

  return {
    fallback: true,
    focus,
    isPaused() {
      return false;
    },
    setExplode(v) {
      state.explodeTarget = clamp(v, 0, 1);
    },
    toggleExplode() {
      const target = state.explodeTarget > 0.5 ? 0 : 1;
      state.explodeTarget = target;
      state.lastInteract = performance.now();
      if (target === 0) Audio.collapse();
      else Audio.explode();
      Audio.haptic("snap");
      return target;
    },
    isExploded() {
      return state.explodeTarget > 0.5;
    },
    setScroll(v) {
      state.scroll = v;
    },
    projectPlate(i) {
      const wy = plateY(i, state.explode);
      const p = project(PLATE_W / 2, wy, PLATE_D / 2);
      const rect = el.getBoundingClientRect();
      return { x: rect.left + p.x, y: rect.top + p.y, inFront: true };
    },
    dispose() {
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", resize);
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    },
  };
}

// Per-layer visual metadata shared by both renderers.
function LAYER_META() {
  return [
    // 0 — frosted smoked optical glass
    { roughness: 0.14, metalness: 0.25, emissive: 0x8be2ff, baseEmissive: 0.26, sideColor: 0x11171e, faceTop: "#141b22", accent: "#7FE3FF", opacity: 0.72, transparent: true, edge: 0xdfe6ee },
    // 1 — anodized dark titanium chassis (clean gunmetal, only the 4 physical LEDs glow green)
    { roughness: 0.34, metalness: 0.82, emissive: 0x9aa8b8, baseEmissive: 0.06, sideColor: 0x161a20, faceTop: "#1a1e24", accent: "#00C48C", opacity: 1, transparent: false, edge: 0x8e99a8 },
    // 2 — luminous crystalline data-bus core
    { roughness: 0.16, metalness: 0.22, emissive: 0x76d6ff, baseEmissive: 0.34, sideColor: 0x0d1824, faceTop: "#0e1a26", accent: "#56CCF2", opacity: 0.82, transparent: true, edge: 0x9fd8ff },
    // 3 — milled gunmetal & brushed steel vault (dark recessed bay, subtle brushed brass traces)
    { roughness: 0.28, metalness: 0.88, emissive: 0xd8c398, baseEmissive: 0.08, sideColor: 0x1e232b, faceTop: "#1d222a", accent: "#D8C398", opacity: 1, transparent: false, edge: 0xbac4d0 },
    // 4 — matte obsidian foundation
    { roughness: 0.44, metalness: 0.42, emissive: 0xaab4c2, baseEmissive: 0.06, sideColor: 0x0f1217, faceTop: "#101318", accent: "#C0C6D0", opacity: 1, transparent: false, edge: 0x768090 },
  ];
}

// ------------------------------------------------------------------
// Entry point
// ------------------------------------------------------------------
export async function initMachine(el, opts = {}) {
  const state = createState();
  let machine = null;

  if (webglAvailable()) {
    try {
      const THREE = await import("three");
      machine = buildThree(THREE, el, state, opts);
    } catch (e) {
      machine = null;
    }
  }

  if (!machine) {
    machine = buildCanvas2D(el, state, opts);
  }

  return machine;
}

export default initMachine;
