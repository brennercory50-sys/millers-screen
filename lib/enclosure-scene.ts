// WebGL presentation of the normalized illustrative enclosure geometry.
// Illustration only: not engineered drawings, dimensions or a design configurator.
// Loaded on demand by components/omega-experience.tsx; the SVG projection remains the fallback.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { modelSegments, modelFaces, partOffset, type Part } from './enclosure-model'

export type SceneState = { angle:number, explode:number, part:Part, night:boolean, material:number, build:number }
export type SceneHandle = { update:(s:SceneState)=>void, dispose:()=>void }
type Options = { reducedMotion:boolean, onAngle:(deg:number)=>void }

const PARTS:Part[]=['perimeter','uprights','roof','gutters','screen']
const THICKNESS:Record<Part,number>={perimeter:.13,uprights:.1,roof:.085,gutters:.15,screen:0}
const clamp=(v:number,a=0,b=1)=>Math.max(a,Math.min(b,v))
const ease=(t:number)=>1-Math.pow(1-clamp(t),3)
const wrap=(deg:number)=>((deg+180)%360+360)%360-180

function canvasTexture(size:number,draw:(c:CanvasRenderingContext2D,s:number)=>void){
 const el=document.createElement('canvas');el.width=el.height=size
 const ctx=el.getContext('2d');if(ctx)draw(ctx,size)
 const t=new THREE.CanvasTexture(el);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t
}

export function createEnclosureScene(canvas:HTMLCanvasElement,opts:Options):SceneHandle{
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2))
 renderer.outputColorSpace=THREE.SRGBColorSpace
 renderer.toneMapping=THREE.ACESFilmicToneMapping
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=THREE.PCFSoftShadowMap

 const scene=new THREE.Scene()
 const pmrem=new THREE.PMREMGenerator(renderer)
 const envTarget=pmrem.fromScene(new RoomEnvironment(),.04)
 scene.environment=envTarget.texture

 const camera=new THREE.PerspectiveCamera(34,620/380,.1,80)
 const target=new THREE.Vector3(0,1.45,0)

 // Lighting
 const hemi=new THREE.HemisphereLight(0xcfe2ff,0x3a322a,1)
 const sun=new THREE.DirectionalLight(0xfff1dc,2.4)
 sun.position.set(5.5,9,4.5);sun.castShadow=true
 sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.radius=3
 const sc=sun.shadow.camera;sc.left=-7;sc.right=7;sc.top=7;sc.bottom=-7;sc.near=1;sc.far=24
 const poolGlow=new THREE.PointLight(0x4fd8ff,0,9,1.6);poolGlow.position.set(0,.5,0)
 const lanterns=[[-3,2.3,-2],[3,2.3,-2],[3,2.3,2],[-3,2.3,2]].map(([x,y,z])=>{const l=new THREE.PointLight(0xffc98a,0,7,1.8);l.position.set(x*.93,y,z*.9);return l})
 scene.add(hemi,sun,poolGlow,...lanterns)

 // Deck, pool and blueprint grid
 const paver=canvasTexture(256,(c,s)=>{c.fillStyle='#5f594f';c.fillRect(0,0,s,s);for(let y=0;y<4;y++)for(let x=-1;x<4;x++){const v=118+((x*7+y*13+20)%5)*7;c.fillStyle='rgb('+(v+16)+','+(v+6)+','+(v-8)+')';c.fillRect(x*64+2+(y%2?32:0),y*64+2,60,60)}})
 paver.repeat.set(5,4)
 const deckMat=new THREE.MeshStandardMaterial({map:paver,roughness:.92,metalness:0,transparent:true})
 const deck=new THREE.Mesh(new THREE.BoxGeometry(8.6,.18,6.4),deckMat);deck.position.y=-.09;deck.receiveShadow=true
 const water=canvasTexture(256,(c,s)=>{const g=c.createLinearGradient(0,0,s,s);g.addColorStop(0,'#1c9fc4');g.addColorStop(1,'#0f7fa8');c.fillStyle=g;c.fillRect(0,0,s,s);c.strokeStyle='rgba(220,250,255,.5)';c.lineWidth=2.2;for(let i=0;i<26;i++){const x=(i*97)%s,y=(i*61)%s,r=14+(i*29)%30;c.beginPath();c.ellipse(x,y,r,r*.55,(i*.7)%3,0,Math.PI*1.5);c.stroke();c.beginPath();c.ellipse(x-s,y,r,r*.55,(i*.7)%3,0,Math.PI*1.5);c.stroke();c.beginPath();c.ellipse(x,y-s,r,r*.55,(i*.7)%3,0,Math.PI*1.5);c.stroke()}})
 water.repeat.set(2,1.2)
 const waterMat=new THREE.MeshStandardMaterial({map:water,emissiveMap:water,emissive:0x66e2ff,emissiveIntensity:.08,roughness:.12,metalness:.25,transparent:true})
 const pool=new THREE.Mesh(new THREE.PlaneGeometry(3.7,1.9),waterMat);pool.rotation.x=-Math.PI/2;pool.position.set(-.15,.012,.1);pool.receiveShadow=true
 const copingMat=new THREE.MeshStandardMaterial({color:0xcfc8bb,roughness:.8,transparent:true})
 const coping=new THREE.Group()
 for(const [w,d,x,z] of [[4,.16,-.15,-.93],[4,.16,-.15,1.13],[.16,2.22,-2.08,.1],[.16,2.22,1.78,.1]]){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.05,d),copingMat);m.position.set(x,.025,z);m.receiveShadow=true;coping.add(m)}
 const grid=new THREE.GridHelper(14,28,0x7fc4ff,0x7fc4ff)
 const gridMat=grid.material as THREE.LineBasicMaterial;gridMat.transparent=true;gridMat.depthWrite=false;grid.position.y=-.01
 scene.add(deck,pool,coping,grid)

 // Frame members grouped by part so each can separate, assemble and highlight
 const aluminum=new THREE.Color(0xd4d9de),blueprint=new THREE.Color(0x0d2436),glow=new THREE.Color(0x7fc4ff),red=new THREE.Color(0xff3b45),screenBase=new THREE.Color(0xdde9f2),screenHot=new THREE.Color(0xff9aa0),hotMetal=new THREE.Color(0xd3222d)
 const groups={} as Record<Part,THREE.Group>,mats={} as Record<Part,THREE.MeshStandardMaterial>
 const unit=new THREE.BoxGeometry(1,1,1),up=new THREE.Vector3(1,0,0)
 for(const part of PARTS){groups[part]=new THREE.Group();scene.add(groups[part])}
 for(const part of PARTS)if(part!=='screen')mats[part]=new THREE.MeshStandardMaterial({color:aluminum,metalness:.9,roughness:.32,transparent:true,emissive:glow,emissiveIntensity:0})
 for(const s of modelSegments){
  const a=new THREE.Vector3(...s.a),b=new THREE.Vector3(...s.b),len=a.distanceTo(b),t=THICKNESS[s.part]
  const m=new THREE.Mesh(unit,mats[s.part]);m.scale.set(len+t*.9,t,t);m.position.copy(a).add(b).multiplyScalar(.5)
  m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());m.castShadow=true;groups[s.part].add(m)
 }
 const mesh=canvasTexture(64,(c,s)=>{c.clearRect(0,0,s,s);c.strokeStyle='rgba(225,236,244,.95)';c.lineWidth=2.2;c.strokeRect(0,0,s,s)})
 mesh.colorSpace=THREE.SRGBColorSpace
 const screenMat=new THREE.MeshBasicMaterial({map:mesh,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false,color:0xdde9f2})
 for(const f of modelFaces){
  const p=f.points.map(q=>new THREE.Vector3(...q)),w=p[0].distanceTo(p[1]),h=p[1].distanceTo(p[2]),g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>p[i].toArray()),3))
  const uv=[[0,0],[w*5,0],[w*5,h*5],[0,h*5]];g.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>uv[i]),2))
  const m=new THREE.Mesh(g,screenMat);m.renderOrder=2;groups.screen.add(m)
 }

 // State: targets come from React, live values ease toward them every frame
 let want:SceneState={angle:35,explode:0,part:'roof',night:false,material:1,build:1}
 const live={az:35*Math.PI/180,el:.4,explode:0,night:0,material:1,build:1}
 let wantAz=live.az,wantEl=.4,lastAngleSent=35,idle=0,dragging=false,visible=true,disposed=false,dirty=true,frame=0,last=performance.now(),sentAt=0
 const still=opts.reducedMotion

 function apply(dt:number){
  const k=still?1:1-Math.exp(-dt*7)
  const step=(from:number,to:number)=>Math.abs(to-from)<.0005?to:from+(to-from)*k
  const before=live.az+live.el+live.explode+live.night+live.material+live.build
  live.az=step(live.az,wantAz);live.el=step(live.el,wantEl);live.explode=step(live.explode,want.explode/100)
  live.night=step(live.night,want.night?1:0);live.material=step(live.material,clamp(want.material));live.build=step(live.build,clamp(want.build))
  if(before!==live.az+live.el+live.explode+live.night+live.material+live.build)dirty=true
  const r=13.4+live.explode*2.4
  camera.position.set(Math.sin(live.az)*Math.cos(live.el)*r,target.y+Math.sin(live.el)*r,Math.cos(live.az)*Math.cos(live.el)*r)
  camera.lookAt(target.x,target.y+live.explode*.35,target.z)
  const m=live.material,n=live.night
  PARTS.forEach((part,i)=>{
   const t=ease(live.build*(PARTS.length+1)-i) // staggered assembly
   const [ox,oy,oz]=partOffset(part,live.explode)
   groups[part].position.set(ox,oy+(1-t)*2.4,oz);groups[part].visible=t>.01
   if(part==='screen'){screenMat.opacity=t*(.16+m*.3)*(want.part==='screen'?1.5:1);screenMat.color.copy(want.part==='screen'?screenHot:screenBase).lerp(want.part==='screen'?screenHot:glow,1-m)}
   else{const mat=mats[part],hot=want.part===part;mat.opacity=t;mat.color.copy(blueprint).lerp(hot?hotMetal:aluminum,m);mat.metalness=.9*m*(hot?.35:1);mat.emissive.copy(hot?red:glow);mat.emissiveIntensity=hot?.75:(1-m)*.95+n*.03}
  })
  deckMat.opacity=m;copingMat.opacity=m;waterMat.opacity=m;deck.visible=pool.visible=coping.visible=m>.01;gridMat.opacity=(1-m)*.5;grid.visible=m<.99
  hemi.intensity=(1-n)*.5+n*.14;sun.intensity=(1-n)*3.2+n*.2;sun.color.setRGB(1-n*.45,.945-n*.3,.86+n*.14)
  scene.environmentIntensity=.7-n*.5;renderer.toneMappingExposure=.95-n*.1
  poolGlow.intensity=n*m*9;waterMat.emissiveIntensity=.08+n*1.5;lanterns.forEach(l=>l.intensity=n*m*5)
 }
 function tick(now:number){
  frame=0;if(disposed)return
  const dt=Math.min(.05,(now-last)/1000);last=now
  if(!still&&!dragging){idle+=dt;if(idle>3.5){wantAz+=dt*.16;dirty=true}}
  if(!still){water.offset.x+=dt*.018;water.offset.y+=dt*.011;dirty=true}
  apply(dt)
  const deg=Math.round(wrap(live.az*180/Math.PI))
  if(deg!==lastAngleSent&&now-sentAt>120){lastAngleSent=deg;sentAt=now;opts.onAngle(deg)}
  if(dirty){renderer.render(scene,camera);dirty=false}
  if(visible&&(!still||Math.abs(wantAz-live.az)>.001))schedule()
 }
 function schedule(){if(!frame&&!disposed)frame=requestAnimationFrame(tick)}

 function resize(){
  const box=canvas.parentElement?.getBoundingClientRect();if(!box||!box.width)return
  renderer.setSize(box.width,box.height,false);camera.aspect=box.width/box.height
  camera.fov=camera.aspect<1.2?44:34;camera.updateProjectionMatrix();dirty=true;schedule()
 }
 const ro=new ResizeObserver(resize);if(canvas.parentElement)ro.observe(canvas.parentElement)
 const io=new IntersectionObserver(e=>{visible=e[0]?.isIntersecting??true;if(visible){last=performance.now();schedule()}},{rootMargin:'120px'})
 io.observe(canvas)

 // Pointer orbit: horizontal drag rotates, vertical drag tilts (mouse/pen only so touch keeps page scrolling)
 let px=0,py=0
 const down=(e:PointerEvent)=>{dragging=true;idle=0;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId);canvas.dataset.dragging='true'}
 const move=(e:PointerEvent)=>{if(!dragging)return;wantAz-=(e.clientX-px)*.0085;if(e.pointerType!=='touch')wantEl=clamp(wantEl+(e.clientY-py)*.005,.1,1.15);px=e.clientX;py=e.clientY;idle=0;dirty=true;schedule()}
 const upH=(e:PointerEvent)=>{dragging=false;idle=0;delete canvas.dataset.dragging;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)}
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',upH);canvas.addEventListener('pointercancel',upH)
 const lost=(e:Event)=>{e.preventDefault()};canvas.addEventListener('webglcontextlost',lost)

 resize();apply(1);renderer.render(scene,camera);schedule()

 return {
  update(s){
   // Only treat the slider as a new instruction when it differs from what the scene last reported
   if(Math.abs(wrap(s.angle-lastAngleSent))>1){const current=wrap(live.az*180/Math.PI);wantAz=live.az+wrap(s.angle-current)*Math.PI/180;lastAngleSent=Math.round(s.angle);idle=0}
   if(s.explode!==want.explode||s.part!==want.part||s.night!==want.night)idle=Math.min(idle,1)
   want=s;dirty=true;schedule()
  },
  dispose(){
   disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect()
   canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',upH);canvas.removeEventListener('pointercancel',upH);canvas.removeEventListener('webglcontextlost',lost)
   scene.traverse(o=>{const m=o as THREE.Mesh;if(m.geometry)m.geometry.dispose()})
   ;[deckMat,waterMat,copingMat,gridMat,screenMat,...Object.values(mats)].forEach(m=>m.dispose());[paver,water,mesh].forEach(t=>t.dispose())
   envTarget.dispose();pmrem.dispose();renderer.dispose()
  }
 }
}
