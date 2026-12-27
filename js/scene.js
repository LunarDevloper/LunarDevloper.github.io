import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const stage = document.querySelector(".hero__stage");
const canvas = document.getElementById("lunar3d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

try {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 4, 6);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.35));

  const material = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.25, roughness: 0.35, side: THREE.DoubleSide });

  const pivot = new THREE.Group();
  scene.add(pivot);

  const resize = () => {
    const { width, height } = stage.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  let mx = 0, my = 0;
  addEventListener("pointermove", (e) => {
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
  });

  new GLTFLoader().load(
    "static/model/lunar.glb",
    (gltf) => {
      const model = gltf.scene;
      model.traverse((o) => { if (o.isMesh) o.material = material; });

      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      const scale = 4.2 / Math.max(size.x, size.y);
      const holder = new THREE.Group();
      holder.add(model);
      holder.scale.setScalar(scale);
      pivot.add(holder);

      stage.classList.add("has-3d");

      const clock = new THREE.Clock();
      let visible = true;
      new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(stage);

      const tick = () => {
        requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        const idle = reduced ? 0 : Math.sin(t * 0.6) * 0.35;
        pivot.rotation.y += (mx * 0.6 + idle - pivot.rotation.y) * 0.05;
        pivot.rotation.x += (my * 0.35 - pivot.rotation.x) * 0.05;
        pivot.position.y = reduced ? 0 : Math.sin(t * 1.1) * 0.08;
        renderer.render(scene, camera);
      };
      tick();
    },
    undefined,
    (err) => console.warn("[lunar] modelo 3D indisponível, usando PNG.", err)
  );
} catch (err) {
  console.warn("[lunar] WebGL indisponível, usando PNG.", err);
}
