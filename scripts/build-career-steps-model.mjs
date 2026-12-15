/*
 * Generates public/models/career-steps.glb, the 3D staircase used by the
 * homepage hero and the phone AR view. Run it again after changing the model:
 *
 *   node scripts/build-career-steps-model.mjs
 *
 * Node names ("plane", "item-0".."item-3") are used by CareerStepsScene.
 */
import { mkdir, writeFile } from "node:fs/promises";

import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// GLTFExporter expects the browser FileReader.
globalThis.FileReader ??= class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend?.();
  }
};

const materials = {};

function material(color, roughness = 0.55) {
  const key = `${color}-${roughness}`;
  materials[key] ??= new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0,
  });
  return materials[key];
}

function box(w, h, d, color, radius = 0.04) {
  const geometry = new RoundedBoxGeometry(
    w,
    h,
    d,
    3,
    Math.min(radius, w / 2, h / 2, d / 2)
  );
  // No textures are used; sharing vertices cuts the file size by about 80%.
  geometry.deleteAttribute("uv");
  return new THREE.Mesh(mergeVertices(geometry), material(color));
}

function cylinder(radiusTop, radiusBottom, height, color, segments = 28) {
  return new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
    material(color)
  );
}

function at(object, x, y, z) {
  object.position.set(x, y, z);
  return object;
}

const INK = "#12263a";
const WHITE = "#ffffff";
const AMBER = "#f5a11a";
const GREEN = "#37b27a";
const BLUE = "#0f4c81";

/* Steps ---------------------------------------------------------------- */

const STEP_WIDTH = 1.5;
const STEP_DEPTH = 2;
const PLANE_HEIGHT = 0.34;
const stepHeights = [0.6, 1.2, 1.8, 2.4];
const stepColors = ["#2f78b7", "#57a0d8", "#93c8ee", "#ffe2a3"];
const stepX = (index) => (index - 1.5) * (STEP_WIDTH + 0.06);

const root = new THREE.Group();
root.name = "career-steps";

stepHeights.forEach((height, index) => {
  root.add(
    at(
      box(STEP_WIDTH, height, STEP_DEPTH, stepColors[index], 0.1),
      stepX(index),
      height / 2,
      0
    )
  );
});

/* Items, each built standing on y = 0 ----------------------------------- */

function cv() {
  const group = new THREE.Group();
  const page = new THREE.Group();
  page.add(at(box(0.84, 1.1, 0.05, WHITE), 0, 0.55, 0));
  const photo = cylinder(0.12, 0.12, 0.02, BLUE);
  photo.rotation.x = Math.PI / 2;
  page.add(at(photo, -0.23, 0.89, 0.03));
  page.add(at(box(0.36, 0.07, 0.02, INK, 0.01), 0.13, 0.93, 0.03));
  page.add(at(box(0.26, 0.045, 0.02, AMBER, 0.01), 0.08, 0.83, 0.03));
  [0.64, 0.6, 0.66, 0.48].forEach((width, row) => {
    page.add(
      at(
        box(width, 0.05, 0.02, "#b4cadd", 0.01),
        -0.34 + width / 2,
        0.64 - row * 0.13,
        0.03
      )
    );
  });
  page.rotation.x = -0.12;
  group.add(page);
  return group;
}

function bubble(width, height, color, dotColor, tailSide) {
  const group = new THREE.Group();
  group.add(at(box(width, height, 0.16, color, 0.08), 0, height / 2, 0));
  const tail = new THREE.Mesh(
    new THREE.ConeGeometry(0.11, 0.24, 4),
    material(color)
  );
  tail.rotation.z = Math.PI + tailSide * 0.5;
  group.add(at(tail, tailSide * width * 0.28, -0.04, 0));
  [-1, 0, 1].forEach((offset) => {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 14, 10),
      material(dotColor)
    );
    group.add(at(dot, offset * 0.15, height / 2, 0.09));
  });
  return group;
}

function interview() {
  const group = new THREE.Group();
  group.add(at(bubble(0.8, 0.46, WHITE, BLUE, -1), -0.12, 0.62, -0.05));
  group.add(at(bubble(0.62, 0.38, GREEN, WHITE, 1), 0.2, 0.16, 0.16));
  return group;
}

function profile() {
  const group = new THREE.Group();
  const card = new THREE.Group();
  card.add(at(box(1.02, 0.92, 0.06, WHITE, 0.05), 0, 0.46, 0));
  card.add(at(box(0.94, 0.26, 0.02, BLUE, 0.01), 0, 0.74, 0.035));
  const ring = cylinder(0.17, 0.17, 0.02, WHITE);
  ring.rotation.x = Math.PI / 2;
  card.add(at(ring, -0.26, 0.6, 0.05));
  const face = cylinder(0.135, 0.135, 0.02, AMBER);
  face.rotation.x = Math.PI / 2;
  card.add(at(face, -0.26, 0.6, 0.065));
  card.add(at(box(0.5, 0.07, 0.02, INK, 0.01), -0.18, 0.34, 0.035));
  card.add(at(box(0.66, 0.045, 0.02, "#b4cadd", 0.01), -0.1, 0.23, 0.035));
  card.add(at(box(0.3, 0.1, 0.03, GREEN, 0.014), -0.28, 0.11, 0.035));
  card.add(at(box(0.3, 0.1, 0.03, "#8fc9f2", 0.014), 0.08, 0.11, 0.035));
  card.rotation.x = -0.12;
  group.add(card);
  return group;
}

/** Solid from a list of triangles, used for the folded paper shapes. */
function folded(points, color) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(points.flat(), 3)
  );
  geometry.computeVertexNormals();
  const paper = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.6,
    side: THREE.DoubleSide,
  });
  return new THREE.Mesh(geometry, paper);
}

function application() {
  const group = new THREE.Group();
  const letter = box(0.82, 0.62, 0.03, WHITE, 0.014);
  group.add(at(letter, 0, 0.6, -0.03));
  group.add(at(box(0.5, 0.05, 0.02, INK, 0.01), -0.08, 0.82, -0.005));
  group.add(at(box(0.62, 0.04, 0.02, "#b4cadd", 0.01), -0.02, 0.73, -0.005));
  group.add(at(box(1.02, 0.64, 0.12, AMBER, 0.05), 0, 0.32, 0.06));
  const flap = folded(
    [
      [-0.47, 0.6, 0.125],
      [0, 0.27, 0.15],
      [0.47, 0.6, 0.125],
    ],
    "#ffd27d"
  );
  group.add(flap);
  const seal = cylinder(0.12, 0.12, 0.04, GREEN);
  seal.rotation.x = Math.PI / 2;
  group.add(at(seal, 0, 0.29, 0.16));
  return group;
}

[cv(), profile(), application(), interview()].forEach((item, index) => {
  item.name = `item-${index}`;
  item.position.set(stepX(index), stepHeights[index], -0.42);
  root.add(item);
});

/* Paper plane, the character that climbs the steps ---------------------- */

const plane = new THREE.Group();
plane.name = "plane";
const nose = [0.52, 0, 0];
const left = folded(
  [nose, [-0.42, 0.13, 0.05], [-0.48, 0.17, 0.42]],
  "#ff9d2e"
);
const right = folded(
  [nose, [-0.48, 0.17, -0.42], [-0.42, 0.13, -0.05]],
  "#ffb74d"
);
const keel = folded(
  [
    nose,
    [-0.4, -0.16, 0],
    [-0.42, 0.13, 0.05],
    nose,
    [-0.42, 0.13, -0.05],
    [-0.4, -0.16, 0],
  ],
  "#e07a0c"
);
plane.add(left, right, keel);
plane.position.set(stepX(0), stepHeights[0] + PLANE_HEIGHT, 0.6);
root.add(plane);

/* Climbing loop, played in the AR view ----------------------------------- */

const times = [];
const positions = [];
const key = (time, x, y) => {
  times.push(time);
  positions.push(x, y + PLANE_HEIGHT, 0.6);
};

let clock = 0;
stepHeights.forEach((height, index) => {
  key(clock, stepX(index), height);
  clock += 1.1;
  key(clock, stepX(index), height);

  if (index < stepHeights.length - 1) {
    const next = stepHeights[index + 1];
    for (let i = 1; i < 10; i += 1) {
      const t = i / 10;
      key(
        clock + t * 0.6,
        THREE.MathUtils.lerp(stepX(index), stepX(index + 1), t),
        THREE.MathUtils.lerp(height, next, t) + Math.sin(Math.PI * t) * 0.6
      );
    }
    clock += 0.6;
  }
});

const climb = new THREE.AnimationClip("climb", -1, [
  new THREE.VectorKeyframeTrack("plane.position", times, positions),
]);

// About 60 cm wide in AR, so it fits on a table.
root.scale.setScalar(0.1);

const scene = new THREE.Scene();
scene.add(root);

const glb = await new GLTFExporter().parseAsync(scene, {
  binary: true,
  animations: [climb],
});

await mkdir("public/models", { recursive: true });
await writeFile("public/models/career-steps.glb", Buffer.from(glb));
console.log(`career-steps.glb: ${Math.round(glb.byteLength / 1024)} KB`);
