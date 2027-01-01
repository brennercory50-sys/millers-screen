'use client'
import { useEffect, useRef, useState } from 'react'
import { projectModel, type Part } from '@/lib/enclosure-model'
import type { SceneHandle } from '@/lib/enclosure-scene'
import { Move3d, MoveHorizontal } from 'lucide-react'
import Image from 'next/image'

export function ViewComparison(){
 const [position,setPosition]=useState(50)
 const box=useRef<HTMLDivElement>(null),touched=useRef(false)
 // One gentle demonstration sweep the first time the comparison scrolls into view.
 useEffect(()=>{
  const el=box.current
  if(!el||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return
  let frame=0
  const io=new IntersectionObserver(entries=>{
   if(!entries[0]?.isIntersecting)return
   io.disconnect();const start=performance.now()
   const run=(now:number)=>{const t=Math.min(1,(now-start)/2200);if(touched.current)return;setPosition(Math.round(50+Math.sin(t*Math.PI*2)*24*(1-t*.35)));if(t<1)frame=requestAnimationFrame(run);else setPosition(50)}
   frame=requestAnimationFrame(run)
  },{threshold:.55})
  io.observe(el)
  return()=>{io.disconnect();cancelAnimationFrame(frame)}
 },[])
 const drag=(e:React.PointerEvent<HTMLDivElement>)=>{
  if(e.type==='pointerdown'){e.currentTarget.setPointerCapture(e.pointerId);touched.current=true}
  if(!e.currentTarget.hasPointerCapture(e.pointerId))return
  const r=e.currentTarget.getBoundingClientRect();setPosition(Math.round(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100))))
 }
 return <div><div ref={box} className="omega-compare" onPointerDown={drag} onPointerMove={drag}>
  <Image src="/images/megaview-1.jpg" alt="Open-view enclosure example" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover"/>
  <div className="absolute inset-0" style={{clipPath:'inset(0 '+(100-position)+'% 0 0)'}}><Image src="/projects/project-72554.jpg" alt="Traditional enclosure example" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover"/></div>
  <span className="omega-label left-3">Traditional</span><span className="omega-label right-3">Open view</span>
  <div className="omega-compare-line" style={{left:position+'%'}} aria-hidden="true"><span><MoveHorizontal size={18}/></span></div>
 </div><label className="omega-range-label" htmlFor="omega-compare">Compare views <span>{position}% traditional</span></label><input id="omega-compare" className="omega-range" type="range" min={0} max={100} value={position} onChange={e=>{touched.current=true;setPosition(Number(e.target.value))}}/><p className="omega-note">Different project photographs, not a before-and-after of the same property. Project geometry and framing vary.</p></div>
}
const parts:{id:Part,name:string,detail:string}[]=[{id:'roof',name:'Roof framing',detail:'The roof framework supports the overhead screen system.'},{id:'uprights',name:'Uprights',detail:'Vertical members connect the enclosure frame to its supporting structure.'},{id:'screen',name:'Screen panels',detail:'Screen mesh spans openings to provide an outdoor barrier.'},{id:'perimeter',name:'Perimeter framing',detail:'Perimeter members connect the enclosure around its footprint.'},{id:'gutters',name:'Gutters',detail:'Gutter systems direct water away where specified for a particular installation.'}]
export function EnclosureExplainer(){
 const [explode,setExplode]=useState(0),[part,setPart]=useState<Part>('roof'),[night,setNight]=useState(false),[angle,setAngle]=useState(35),[mode,setMode]=useState<'scroll'|'blueprint'|'material'>('scroll'),[progress,setProgress]=useState(0)
 const scene=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null),handle=useRef<SceneHandle|null>(null)
 const [webgl,setWebgl]=useState(false)
 // Load the WebGL scene only when the section approaches the viewport. Any failure keeps the SVG projection.
 useEffect(()=>{
  const el=scene.current,cv=canvas.current
  if(!el||!cv||!('IntersectionObserver' in window)||!window.WebGLRenderingContext)return
  if((navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData)return
  let cancelled=false
  const io=new IntersectionObserver(entries=>{
   if(!entries[0]?.isIntersecting)return
   io.disconnect()
   import('@/lib/enclosure-scene').then(({createEnclosureScene})=>{
    if(cancelled)return
    handle.current=createEnclosureScene(cv,{reducedMotion:window.matchMedia('(prefers-reduced-motion: reduce)').matches,onAngle:setAngle})
    setWebgl(true)
   }).catch(()=>{handle.current=null})
  },{rootMargin:'500px 0px'})
  io.observe(el)
  return()=>{cancelled=true;io.disconnect();handle.current?.dispose();handle.current=null}
 },[])
 useEffect(()=>{
  if(mode!=='scroll')return
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0
  const update=()=>{frame=0;if(!scene.current)return;const r=scene.current.getBoundingClientRect();setProgress(mq.matches?1:Math.max(0,Math.min(1,(window.innerHeight*.8-r.top)/(window.innerHeight*.65))))}
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
  schedule();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);mq.addEventListener('change',schedule)
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);mq.removeEventListener('change',schedule)}
 },[mode])
 const material=mode==='material'?1:mode==='blueprint'?0:progress
 // In WebGL the scroll reveal first assembles the frame as a blueprint, then brings in materials.
 const build=mode==='scroll'?Math.min(1,progress/.6):1
 const finish=mode==='material'?1:mode==='blueprint'?0:Math.max(0,Math.min(1,(progress-.5)/.5))
 useEffect(()=>{if(webgl)handle.current?.update({angle,explode,part,night,material:finish,build})},[webgl,angle,explode,part,night,finish,build])
 const projected=webgl?null:projectModel(angle,explode)
 return <div className="omega-lab"><div ref={scene} className={'omega-model '+(night?'omega-night':'')} data-webgl={webgl?'true':undefined}>
  <canvas ref={canvas} className="omega-canvas" hidden={!webgl} role="img" aria-label="Illustrative three-dimensional enclosure model. Drag to rotate, or use the rotate and separate sliders below."/>
  {webgl&&<p className="omega-drag-hint" aria-hidden="true"><Move3d size={15}/> Drag to rotate</p>}
  {projected&&<svg viewBox="0 0 620 380" role="img" aria-label="Illustrative three-dimensional enclosure projection with rotatable geometry and separated components">
   <defs><pattern id="omega-mesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0H7M0 0V7" fill="none" stroke="#a7becd" strokeWidth=".65" opacity=".65"/></pattern><linearGradient id="omega-aluminum"><stop stopColor="#656f7b"/><stop offset=".48" stopColor="#e1e6eb"/><stop offset="1" stopColor="#86919c"/></linearGradient></defs>
   <g opacity={1-material*.75} stroke="#91a9be" strokeWidth=".7">{Array.from({length:16},(_,i)=><path key={i} d={'M'+(i*42)+' 0V380 M0 '+i*25+'H620'} opacity=".16"/>)}</g>
   {projected.faces.map((f,i)=><polygon key={'f'+i} points={f.points.map(p=>p.x+','+p.y).join(' ')} fill="url(#omega-mesh)" opacity={.22+material*.35} stroke={part==='screen'?'#ff5a61':'#7892a4'} strokeWidth={part==='screen'?2:1}/>)}
   {projected.segments.map((s,i)=><line key={i} x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke={s.part===part?'#ff5a61':material>.5?'url(#omega-aluminum)':'#94bad3'} strokeWidth={s.part===part?4.5:2.3+material*1.3} strokeLinecap="round"/>)}
  </svg>}</div><div className="omega-lab-controls"><div className="omega-actions">{(['scroll','blueprint','material'] as const).map(m=><button key={m} type="button" className="btn-secondary" aria-pressed={mode===m} onClick={()=>setMode(m)}>{m==='scroll'?'Scroll reveal':m==='blueprint'?'Blueprint view':'Material view'}</button>)}<button type="button" className="btn-secondary" aria-pressed={night} onClick={()=>setNight(v=>!v)}>{night?'Night lighting':'Day lighting'}</button></div>
  <label className="omega-range-label" htmlFor="omega-angle">Rotate view <span>{angle}°</span></label><input id="omega-angle" className="omega-range" type="range" min={-180} max={180} value={angle} onChange={e=>setAngle(Number(e.target.value))}/>
  <label className="omega-range-label" htmlFor="omega-explode">Separate components <span>{explode}%</span></label><input id="omega-explode" className="omega-range" type="range" min={0} max={100} value={explode} onChange={e=>setExplode(Number(e.target.value))}/><div className="omega-parts">{parts.map(p=><button key={p.id} type="button" aria-pressed={part===p.id} onClick={()=>setPart(p.id)}>{p.name}</button>)}</div><p aria-live="polite" className="omega-detail">{parts.find(p=>p.id===part)?.detail}</p><p className="omega-note">Illustrative rotatable 3D model; pool, deck and lighting are representative only. Not engineered drawings, actual specifications, or a customer design configurator.</p></div></div>
}
