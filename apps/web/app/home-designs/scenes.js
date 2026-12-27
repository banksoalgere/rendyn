import {
  AmbientLight, DirectionalLight, Group, HemisphereLight, MathUtils,
  OrthographicCamera, Scene, Vector3, WebGLRenderer,
} from 'three';
import { scenes } from './models';

/**
 * @param {HTMLDivElement} stage
 * @param {HTMLCanvasElement} canvas
 * @param {import('./designs').HomeDesignId} design
 */
export function mountScene(stage, canvas, design) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  const scene = new Scene();
  const camera = new OrthographicCamera(-2, 2, 2, -2, 0.1, 30);
  camera.position.z = 10;

  scene.add(new AmbientLight('#ffffff', 0.47));
  scene.add(new HemisphereLight('#ffffff', '#77746b', 1.65));
  const key = new DirectionalLight('#fffdf2', 2.6);
  key.position.set(-3, 5, 6);
  const rim = new DirectionalLight('#cfdafa', 1.6);
  rim.position.set(3, 0.8, -4);
  scene.add(key, rim);

  const group = new Group();
  const study = scenes[design];
  const [baseX, baseY, baseZ] = study.rotation;
  group.rotation.set(baseX, baseY, baseZ);
  study.build(group);
  scene.add(group);

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = new Vector3();
  let frame = 0;
  let visible = true;
  let contextLost = false;
  let entrance = motion.matches ? 0 : performance.now();

  function render(now) {
    frame = 0;
    if (!visible || document.hidden || contextLost) return;

    const progress = entrance ? Math.min((now - entrance) / 2200, 1) : 1;
    const drift = (1 - progress) ** 3;
    group.rotation.x = MathUtils.lerp(group.rotation.x, baseX + pointer.y * 0.20 - drift * 0.12, 0.14);
    group.rotation.y = MathUtils.lerp(group.rotation.y, baseY + pointer.x * 0.26 + drift * 0.34, 0.14);
    group.position.y = -drift * 0.22;
    renderer.render(scene, camera);
    stage.dataset.ready = 'true';

    const moving = Math.abs(group.rotation.x - baseX - pointer.y * 0.20) > 0.001
      || Math.abs(group.rotation.y - baseY - pointer.x * 0.26) > 0.001;
    if (progress < 1 || moving) schedule();
  }

  function schedule() {
    if (!frame && visible && !document.hidden && !contextLost) frame = requestAnimationFrame(render);
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = stage;
    if (!width || !height) return;
    const aspect = width / height;
    const view = Math.max(study.frame, study.width / aspect);
    camera.left = -view * aspect / 2;
    camera.right = view * aspect / 2;
    camera.top = view / 2;
    camera.bottom = -view / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    schedule();
  }

  function move(event) {
    if (motion.matches || event.pointerType !== 'mouse') return;
    const bounds = stage.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width - 0.5, (event.clientY - bounds.top) / bounds.height - 0.5, 0);
    schedule();
  }

  function resetPointer() {
    pointer.set(0, 0, 0);
    schedule();
  }

  function updateMotion() {
    if (motion.matches) {
      entrance = 0;
      group.rotation.set(baseX, baseY, baseZ);
    }
    resetPointer();
  }

  function loseContext(event) {
    event.preventDefault();
    contextLost = true;
    delete stage.dataset.ready;
  }

  function restoreContext() {
    contextLost = false;
    resize();
  }

  const onResize = new ResizeObserver(resize);
  const onVisibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  onResize.observe(stage);
  onVisibility.observe(stage);
  stage.addEventListener('pointermove', move);
  stage.addEventListener('pointerleave', resetPointer);
  canvas.addEventListener('webglcontextlost', loseContext);
  canvas.addEventListener('webglcontextrestored', restoreContext);
  motion.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', schedule);
  resize();

  return () => {
    cancelAnimationFrame(frame);
    onResize.disconnect();
    onVisibility.disconnect();
    stage.removeEventListener('pointermove', move);
    stage.removeEventListener('pointerleave', resetPointer);
    canvas.removeEventListener('webglcontextlost', loseContext);
    canvas.removeEventListener('webglcontextrestored', restoreContext);
    motion.removeEventListener('change', updateMotion);
    document.removeEventListener('visibilitychange', schedule);
    const resources = new Set();
    group.traverse((object) => {
      if (object.geometry) resources.add(object.geometry);
      if (object.material) resources.add(object.material);
      if (object.isInstancedMesh) object.dispose();
    });
    resources.forEach((resource) => resource.dispose());
    renderer.dispose();
    delete stage.dataset.ready;
  };
}
