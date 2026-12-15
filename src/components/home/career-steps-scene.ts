import {
  ACESFilmicToneMapping,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  type Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/*
 * Loaded on demand by HeroCareerSteps, so three.js never blocks the page.
 * The model comes from scripts/build-career-steps-model.mjs.
 */

export const MODEL_URL = "/models/career-steps.glb";

const HOP_SECONDS = 0.55;
const HOP_HEIGHT = 0.75;

interface SceneOptions {
  canvas: HTMLCanvasElement;
  still: boolean;
  initialStep: number;
}

export interface CareerStepsScene {
  goTo: (step: number) => void;
  dispose: () => void;
}

export async function createCareerStepsScene({
  canvas,
  still,
  initialStep,
}: SceneOptions): Promise<CareerStepsScene> {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });

  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(23, 1, 1, 40);
  camera.position.set(-4.2, 5.6, 12.4);
  camera.lookAt(0, 1.6, 0);

  scene.add(new HemisphereLight("#ffffff", "#5b86ad", 2.1));

  const sun = new DirectionalLight("#fff4e0", 3.2);
  sun.position.set(-4, 9, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  sun.shadow.camera.left = -5;
  sun.shadow.camera.right = 5;
  sun.shadow.camera.top = 5;
  sun.shadow.camera.bottom = -4;
  scene.add(sun);

  const floor = new Mesh(
    new PlaneGeometry(24, 24),
    new ShadowMaterial({ opacity: 0.28 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;

  const stage = new Group();
  stage.add(floor);
  scene.add(stage);

  let model: Object3D;

  try {
    model = (await new GLTFLoader().loadAsync(MODEL_URL)).scene;
  } catch (error) {
    renderer.dispose();
    throw error;
  }

  // The file is sized for AR (metres); bring it back to scene units.
  model.scale.setScalar(10);
  model.traverse((node) => {
    if (node instanceof Mesh) {
      node.castShadow = true;
      node.receiveShadow = true;
    }
  });
  stage.add(model);

  const plane = model.getObjectByName("plane");
  const items = [0, 1, 2, 3].map((index) =>
    model.getObjectByName(`item-${index}`)
  );

  if (!plane || items.some((item) => !item)) {
    renderer.dispose();
    throw new Error("career-steps.glb is missing expected nodes");
  }

  const props = items as Object3D[];
  const itemBaseY = props.map((item) => item.position.y);
  // The plane is stored hovering over the first step.
  const hover = plane.position.y - itemBaseY[0];
  const landings = props.map(
    (item) =>
      new Vector3(item.position.x, item.position.y + hover, plane.position.z)
  );

  let current = initialStep;
  let target = initialStep;
  let hop = 1;
  let hopFrom = initialStep;
  const emphasis: number[] = props.map((_, index) => (index === initialStep ? 1 : 0));
  plane.position.copy(landings[current]);

  const pointer = { x: 0, y: 0 };
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let onScreen = true;
  let disposed = false;

  function draw(delta: number) {
    elapsed += delta;

    // Move one step at a time until the plane reaches the target.
    if (hop >= 1 && current !== target) {
      hopFrom = current;
      current += Math.sign(target - current);
      hop = 0;
    }

    if (hop < 1) {
      // Long trips back down are quicker than a single climb.
      const speed = Math.abs(target - current) > 0 ? 1.8 : 1;
      hop = Math.min(hop + (delta / HOP_SECONDS) * speed, 1);
      const eased = MathUtils.smootherstep(hop, 0, 1);
      const arc = Math.sin(Math.PI * eased);

      plane!.position.lerpVectors(landings[hopFrom], landings[current], eased);
      plane!.position.y += arc * HOP_HEIGHT;
      // Nose up on the way out, nose down before landing.
      plane!.rotation.x = eased * Math.PI * 2;
      plane!.rotation.z = (0.5 - eased) * 1.1;
    } else {
      const drift = still ? 0 : Math.sin(elapsed * 1.6);
      plane!.rotation.x = drift * 0.1;
      plane!.rotation.z = 0;
      plane!.position.y = landings[current].y + drift * 0.05;
    }

    // Turn around for the trip back down.
    const heading = hop < 1 && current < hopFrom ? Math.PI : 0;
    plane!.rotation.y = still
      ? 0
      : MathUtils.damp(plane!.rotation.y, heading, 9, delta);

    props.forEach((item, index) => {
      const goal = index === current ? 1 : 0;
      emphasis[index] = still
        ? goal
        : MathUtils.damp(emphasis[index], goal, 7, delta);

      const amount = emphasis[index];
      const float = still ? 0 : Math.sin(elapsed * 1.8 + index) * 0.035;

      item.scale.setScalar(1 + amount * 0.18);
      item.position.y = itemBaseY[index] + amount * (0.12 + float);
    });

    if (!still) {
      const scrolled = MathUtils.clamp(
        window.scrollY / window.innerHeight,
        0,
        1
      );
      stage.rotation.y = MathUtils.damp(
        stage.rotation.y,
        pointer.x * 0.22 - scrolled * 0.5,
        4,
        delta
      );
      stage.rotation.x = MathUtils.damp(
        stage.rotation.x,
        pointer.y * 0.07,
        4,
        delta
      );
    }

    renderer.render(scene, camera);
  }

  function tick(now: number) {
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    draw(delta);
    frame = window.requestAnimationFrame(tick);
  }

  function updateLoop() {
    const shouldRun = !still && onScreen && !document.hidden && !disposed;

    if (shouldRun && !frame) {
      last = performance.now();
      frame = window.requestAnimationFrame(tick);
    } else if (!shouldRun && frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;

    if (!clientWidth || !clientHeight) {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    draw(0);
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") {
      return;
    }

    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updateLoop();
  });
  visibilityObserver.observe(canvas);

  document.addEventListener("visibilitychange", updateLoop);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  resize();
  updateLoop();

  return {
    goTo(step) {
      target = step;

      if (still) {
        current = step;
        plane.position.copy(landings[step]);
        draw(0);
      }
    },

    dispose() {
      disposed = true;
      updateLoop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", updateLoop);
      window.removeEventListener("pointermove", onPointerMove);

      scene.traverse((node) => {
        if (node instanceof Mesh) {
          node.geometry.dispose();
          [node.material].flat().forEach((item) => item.dispose());
        }
      });
      renderer.dispose();
    },
  };
}
