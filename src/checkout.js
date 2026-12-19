import * as T from 'three';
import { gsap } from 'gsap';

function checkout() {
  const stage = document.querySelector('.stage');
  const canvas = stage.querySelector('canvas');
  const fallback = stage.querySelector('img');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const context = canvas.getContext('webgl2', {alpha:true,antialias:true});
  if (!context) return;
  const renderer = new T.WebGLRenderer({canvas, context, alpha:true, antialias:true});
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-2,2,1.56,-1.56,.1,30);
  camera.position.set(0,3.8,10);
  camera.lookAt(0,0,0);
  const model = new T.Group();
  scene.add(model);
  const glaze = new T.MeshStandardMaterial({color:0x6844e9, roughness:.25});
  const cream = new T.MeshStandardMaterial({color:0xfff5dc, roughness:.35});
  const add = (geometry,material,parent=model)=>{
    const mesh=new T.Mesh(geometry,material);
    parent.add(mesh);
    return mesh;
  };
  const lathe = (points,material)=>add(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),96),material);
  lathe([[0,-1.04],[.76,-1.04],[.84,-1.025],[.91,-.985],[.96,-.91],[.985,-.8],[1.04,.89],[1.037,.93],[1.016,.96],[.98,.97],[.945,.957],[.926,.925],[.925,.89],[.86,-.77],[.8,-.88],[0,-.88]],glaze);
  const handle = add(new T.TorusGeometry(.58,.142,24,64,Math.PI*1.12),glaze);
  handle.rotation.z=-Math.PI*.56;
  handle.position.set(1.02,.04,0);
  const coffee = add(new T.CylinderGeometry(.918,.91,.05,96),new T.MeshStandardMaterial({color:0x401c10,roughness:.28}));
  coffee.position.y=.79;
  const edge=add(new T.TorusGeometry(.898,.014,8,96),new T.MeshStandardMaterial({color:0xc87c3d}));
  edge.rotation.x=Math.PI/2;
  edge.position.y=.818;
  // Wrap a raised code mark around the curved surface.
  const mark = new T.Group();
  mark.rotation.y=.18;
  model.add(mark);
  function stroke(a,b){
    const points=[];
    for(let i=0;i<=12;i++){
      const t=i/12, angle=a[0]+(b[0]-a[0])*t, y=a[1]+(b[1]-a[1])*t;
      const r=1.023+.032*y;
      points.push(new T.Vector3(Math.sin(angle)*r,y,Math.cos(angle)*r));
    }
    add(new T.TubeGeometry(new T.CatmullRomCurve3(points),16,.048,10,false),cream,mark);
    for(const p of [points[0],points.at(-1)])add(new T.SphereGeometry(.048,12,10),cream,mark).position.copy(p);
  }
  for(const s of [-1,1]){
    stroke([s*.32,.23],[s*.55,.02]);
    stroke([s*.55,.02],[s*.32,-.19]);
  }
  stroke([.11,.34],[-.11,-.3]);
  model.position.set(-.23,.04,0);
  model.rotation.y=-.34;
  const light=(color,power,x,y,z)=>{
    const lamp=new T.DirectionalLight(color,power);
    lamp.position.set(x,y,z);
    scene.add(lamp);
  };
  scene.add(new T.HemisphereLight(0xfffaff,0x948ce8,1.45));
  light(0xfff3da,2.4,-4,6,4);
  light(0xffeeff,3.7,3,4,-3);
  light(0xbbbaff,1.15,4,0,4);
  const texture=document.createElement('canvas');
  texture.width=texture.height=128;
  const ctx=texture.getContext('2d');
  const gradient=ctx.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'rgba(39,18,98,.54)');
  gradient.addColorStop(.55,'rgba(52,21,128,.22)');
  gradient.addColorStop(1,'rgba(64,28,140,0)');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,128,128);
  const shadow=add(new T.PlaneGeometry(3.9,2.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(texture),transparent:true,depthWrite:false}),scene);
  shadow.rotation.x=-Math.PI/2;
  shadow.position.set(.03,-1.02,0);
  const draw=()=>renderer.render(scene,camera);
  function resize(){
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    const span=Math.max(1.56,1.94*h/w);
    camera.top=span;camera.bottom=-span;camera.right=span*w/h;camera.left=-camera.right;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(2,devicePixelRatio));
    renderer.setSize(w,h,false);
    draw();
  }
  resize();
  canvas.hidden=false;
  fallback.hidden=true;
  const observer=new ResizeObserver(resize);
  observer.observe(stage);
  function turn(x,y){
    if(reduced.matches)return;
    gsap.to(model.rotation,{y:-.34+x*.56,x:y*.16,duration:.52,ease:'power2.out',overwrite:true,onUpdate:draw});
  }
  stage.addEventListener('pointermove',ev=>{
    if(ev.pointerType!=='mouse')return;
    const rect=stage.getBoundingClientRect();
    turn(2*(ev.clientX-rect.left)/rect.width-1,2*(ev.clientY-rect.top)/rect.height-1);
  });
  stage.addEventListener('pointerleave',()=>turn(0,0));
  document.addEventListener('checkout-change',ev=>{
    if(reduced.matches)return;
    gsap.fromTo(model.position,{y:.23},{y:.04,duration:.5,ease:'bounce.out',onUpdate:draw,overwrite:true});
    gsap.fromTo(model.rotation,{z:ev.detail*.13},{z:0,duration:.45,ease:'power2.out',onUpdate:draw,overwrite:true});
    gsap.fromTo('#total',{scale:1.1},{scale:1,duration:.36,overwrite:true});
  });
  canvas.addEventListener('webglcontextlost',()=>{canvas.hidden=true;fallback.hidden=false;observer.disconnect()});
  if(!reduced.matches)gsap.from(model.rotation,{y:-1.45,duration:1.12,ease:'power3.out',onUpdate:draw});
}
checkout();
