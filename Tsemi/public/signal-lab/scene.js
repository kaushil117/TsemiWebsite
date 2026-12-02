import * as THREE from "../circuit/vendor/three.module.min.js";

const canvas = document.querySelector("canvas");
const status = document.querySelector("#status");
const motion = document.querySelector("#motion");
const reset = document.querySelector("#reset");
async function start() {
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
  const response = await fetch("./esp32.json");
  if (!response.ok) throw Error("Model unavailable");
  const parts = await response.json();
  const scene = new THREE.Scene();
  const board = new THREE.Group();
  scene.add(board);
  const camera = new THREE.OrthographicCamera(-5,5,4,-4,.1,50);
  camera.position.z = 15;
  scene.add(new THREE.HemisphereLight(0xffffff,0x586b91,2));
  const light = new THREE.DirectionalLight(0xffeed6,3);
  light.position.set(-4,6,9);
  scene.add(light);
  const module = new THREE.Group();
  for (const part of Object.values(parts)) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position",new THREE.Float32BufferAttribute(part.points,3));
    geometry.setIndex(part.indices);
    geometry.computeVertexNormals();
    module.add(new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({
      color:new THREE.Color().setRGB(...part.color,THREE.SRGBColorSpace),metalness:.42,roughness:.36
    })));
  }
  const bounds = new THREE.Box3().setFromObject(module);
  const scale = 2.6/(bounds.max.y-bounds.min.y);
  const center = bounds.getCenter(new THREE.Vector3());
  module.scale.setScalar(scale);
  module.position.set(-center.x*scale,-center.y*scale,.12-bounds.min.z*scale);
  board.add(module);
  function block(x,y,z,w,h,d,color) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color}));
    mesh.position.set(x,y,z);
    board.add(mesh);
  }
  block(0,0,0,6.8,4.1,.18,0x163c40);
  const tracks = [];
  for (const side of [-1,1]) {
    for (let i=0;i<9;i++) {
      const y=(i-4)*.205;
      const end=y*1.75;
      const bend=1.52+(4-Math.abs(i-4))*.1;
      const points=[[.8,y],[bend,y],[bend+Math.abs(end-y),end],[3.05,end]]
        .map(([x,y])=>new THREE.Vector3(side*x,y,.107));
      const path=new THREE.CurvePath();
      for(let j=1;j<points.length;j++) path.add(new THREE.LineCurve3(points[j-1],points[j]));
      const color = i%3===0 ? 0xffbd75 : 0x81f9e3;
      board.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:0x6c9287})));
      block(side*3.1,end,.12,.16,.09,.03,0xbfaa79);
      const pulse=new THREE.Mesh(new THREE.SphereGeometry(.043,10,8),new THREE.MeshBasicMaterial({color}));
      const tail=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.slice(0,2)),new THREE.LineBasicMaterial({color}));
      board.add(pulse,tail);
      tracks.push({path,pulse,tail,offset:(i*.137+(side+1)*.18)%1});
    }
  }
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  let playing=!preference.matches, elapsed=0, yaw=0, pitch=0, drag;
  function controls(){motion.textContent=playing?"Pause motion":"Play motion";}
  motion.onclick=()=>{playing=!playing;controls();};
  preference.onchange=()=>{playing=!preference.matches;controls();};
  reset.onclick=()=>{yaw=0;pitch=0;};
  canvas.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0)return;
    drag={x:e.clientX,y:e.clientY,yaw,pitch};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!drag || !e.isPrimary)return;
    yaw=drag.yaw+(e.clientX-drag.x)*.008;
    pitch=THREE.MathUtils.clamp(drag.pitch+(e.clientY-drag.y)*.005,-.75,.75);
  };
  canvas.onlostpointercapture=()=>{drag=null;};
  canvas.onkeydown=e=>{
    if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
    e.preventDefault();
    if(e.key==="ArrowLeft")yaw-=.15;
    if(e.key==="ArrowRight")yaw+=.15;
    if(e.key==="ArrowUp")pitch=Math.max(-.75,pitch-.12);
    if(e.key==="ArrowDown")pitch=Math.min(.75,pitch+.12);
  };
  function resize(){
    const aspect=canvas.clientWidth/canvas.clientHeight;
    const h=Math.max(2.65,4.05/aspect);
    Object.assign(camera,{left:-h*aspect,right:h*aspect,top:h,bottom:-h});
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(2,devicePixelRatio));
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  }
  resize();
  new ResizeObserver(resize).observe(canvas);
  controls();motion.disabled=reset.disabled=false;
  status.textContent="Drag or use arrow keys to rotate";
  let previous=performance.now();
  renderer.setAnimationLoop(now=>{
    if(playing)elapsed+=Math.min(.05,(now-previous)/1000);
    previous=now;
    board.rotation.set(-.45+pitch,-.19+yaw+.07*Math.sin(elapsed*.6),-.13);
    board.position.y=.06*Math.sin(elapsed);
    for(const {path,pulse,tail,offset} of tracks){
      const t=(elapsed*.32+offset)%1;
      path.getPoint(t,pulse.position);
      const behind=path.getPoint(Math.max(0,t-.08));
      const vertices=tail.geometry.attributes.position;
      vertices.setXYZ(0,behind.x,behind.y,behind.z);
      vertices.setXYZ(1,pulse.position.x,pulse.position.y,pulse.position.z);
      vertices.needsUpdate=true;
      tail.frustumCulled=false;
    }
    renderer.render(scene,camera);
  });
}
start().catch(()=>{status.textContent="The 3D view needs WebGL and the local ESP32 model. Reload to try again.";});
