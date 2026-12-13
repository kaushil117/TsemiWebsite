import * as THREE from "./vendor/three.module.min.js";

const canvas = document.querySelector("canvas");
const reset = document.querySelector("#reset");
const status = document.querySelector("#status");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
} catch {
  status.textContent = "This browser needs WebGL to display the circuit module.";
  reset.disabled = true;
}
const chipLabelFont = '600 96px "Bricolage Grotesque"';
if (renderer) document.fonts.load(chipLabelFont, "TSEMI").then(start, start);

function start() {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 40);
  camera.position.z = 10;
  const board = new THREE.Group();
  scene.add(board);
  scene.add(new THREE.HemisphereLight(0xfffaf1, 0xadaba2, 2));
  const light = new THREE.DirectionalLight(0xfff1d4, 3);
  light.position.set(-3, 4, 6);
  scene.add(light);

  const material = (color, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness: 0.44 });
  const substrate = material(0x234039);
  const ceramic = material(0x242629);
  const copper = material(0xc69350, 0.48);
  const silver = material(0xb5b7ad, 0.45);
  const unit = new THREE.BoxGeometry();
  function box(x, y, z, width, height, depth, surface) {
    const mesh = new THREE.Mesh(unit, surface);
    mesh.scale.set(width, height, depth);
    mesh.position.set(x, y, z);
    board.add(mesh);
    return mesh;
  }

  box(0, 0, 0, 4.6, 3, 0.13, substrate);
  box(0, 0, 0.14, 1.55, 1.38, 0.18, ceramic);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const y = (i - 4.5) * 0.12;
      box(side * 0.82, y, 0.1, 0.18, 0.055, 0.07, silver);
      const endY = y * 1.85;
      const points = [[0.9, y], [1.12, y], [1.12 + Math.abs(endY-y), endY], [2.19, endY]];
      for (let j = 1; j < points.length; j++) {
        const [x1,y1] = points[j-1], [x2,y2] = points[j];
        const dx = side * (x2-x1), dy = y2-y1;
        const track = box(side*(x1+x2)/2, (y1+y2)/2, 0.07, Math.hypot(dx,dy), 0.018, 0.009, copper);
        track.rotation.z = Math.atan2(dy,dx);
      }
      box(side*2.19, endY, 0.08, 0.12, 0.065, 0.02, copper);
      box(y, side*0.74, 0.1, 0.055, 0.15, 0.07, silver);
    }
    for (let i = 0; i < 7; i++) {
      const x = (i-3)*0.27;
      box(x, side*1.1, 0.1, 0.15, 0.24, 0.06, silver);
      box(x, side*1.1, 0.14, 0.15, 0.13, 0.07, ceramic);
    }
  }
  const mark = document.createElement("canvas");
  mark.width = 512;
  mark.height = 160;
  const pen = mark.getContext("2d");
  pen.fillStyle = "#ddd8c9";
  pen.font = chipLabelFont + ", Arial, sans-serif";
  pen.textAlign = "center";
  pen.fillText("TSEMI", 256, 112);
  const ink = new THREE.CanvasTexture(mark);
  ink.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.39),
    new THREE.MeshBasicMaterial({map: ink, transparent: true}));
  label.position.z = 0.235;
  board.add(label);

  function resize() {
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const halfHeight = Math.max(2.25, 2.9/aspect);
    camera.left = -halfHeight*aspect;
    camera.right = halfHeight*aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();
  const pose = { yaw: 0, tiltX: 0, tiltY: 0 };
  let yaw = 0;
  let drag = null;
  function move(target) {
    gsap.to(pose, { ...target, duration: motion.matches ? 0 : 0.35, overwrite: "auto" });
  }
  canvas.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { x: event.clientX, yaw };
    canvas.setPointerCapture(event.pointerId);
  };
  canvas.onpointermove = event => {
    if (!event.isPrimary) return;
    if (drag) {
      yaw = drag.yaw + (event.clientX-drag.x)*0.012;
      move({ yaw, tiltX: 0, tiltY: 0 });
    } else if (!motion.matches && event.pointerType !== "touch") {
      const rect = canvas.getBoundingClientRect();
      move({ tiltX: ((event.clientY-rect.top)/rect.height-0.5)*0.42,
             tiltY: ((event.clientX-rect.left)/rect.width-0.5)*0.55 });
    }
  };
  canvas.onlostpointercapture = () => { drag = null; };
  canvas.onpointerleave = () => move({ tiltX: 0, tiltY: 0 });
  canvas.onkeydown = event => {
    if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    yaw += event.key === "ArrowLeft" ? -0.25 : 0.25;
    move({ yaw });
  };
  reset.onclick = () => { yaw = 0; move({ yaw, tiltX: 0, tiltY: 0 }); };
  gsap.ticker.add(time => {
    board.rotation.set(-0.46 + pose.tiltX, -0.29 + pose.yaw + pose.tiltY, -0.12);
    board.position.y = motion.matches ? 0 : Math.sin(time*1.15)*0.095;
    renderer.render(scene, camera);
  });
}
