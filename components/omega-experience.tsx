'use client'
import { useState } from 'react'
import Image from 'next/image'

export function ViewComparison(){
 const [position,setPosition]=useState(50)
 return <div><div className="omega-compare">
  <Image src="/images/megaview-compare-open.jpg" alt="Open-view enclosure example" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover"/>
  <div className="absolute inset-0" style={{clipPath:'inset(0 '+(100-position)+'% 0 0)'}}><Image src="/images/megaview-compare-traditional.jpg" alt="Traditional enclosure example" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover"/></div>
  <span className="omega-label left-3">Traditional</span><span className="omega-label right-3">Open view</span>
  <div className="omega-compare-line" style={{left:position+'%'}} aria-hidden="true"/>
 </div><label className="omega-range-label" htmlFor="omega-compare">Compare views <span>{position}% traditional</span></label><input id="omega-compare" className="omega-range" type="range" min={0} max={100} value={position} onChange={e=>setPosition(Number(e.target.value))}/><p className="omega-note">Visual examples; project geometry and framing vary.</p></div>
}
const parts=[{name:'Roof framing',detail:'The roof framework supports the overhead screen system.'},{name:'Uprights',detail:'Vertical members connect the enclosure frame to its supporting structure.'},{name:'Screen panels',detail:'Screen mesh spans openings to provide an outdoor barrier.'},{name:'Perimeter framing',detail:'Perimeter members connect the enclosure around its footprint.'}]
export function EnclosureExplainer(){
 const [explode,setExplode]=useState(0),[part,setPart]=useState(0),[night,setNight]=useState(false),[blueprint,setBlueprint]=useState(true)
 const shift=explode*.65,stroke=blueprint?'#94bad3':'#c5c9cd'
 return <div className="omega-lab"><div className={'omega-model '+(night?'omega-night':'')}>
  <svg viewBox="0 0 620 380" role="img" aria-label="Illustrative axonometric enclosure with separated roof, upright, screen and perimeter layers">
   <defs><pattern id="omega-mesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0H7M0 0V7" fill="none" stroke="#9ab0c0" strokeWidth=".6" opacity=".55"/></pattern></defs>
   <g fill="none" stroke="#50616e" strokeWidth="1" opacity=".45">{Array.from({length:11},(_,i)=><path key={i} d={'M'+(60+i*42)+' 315 l120 -68 M'+(100+i*38)+' 250 l130 70'}/>)}</g>
   <g transform={'translate(0 '+shift*.48+')'} fill="#29323b" stroke={part===3?'#ff5a61':stroke} strokeWidth="4"><path d="M100 270L390 320 530 230 240 180Z"/></g>
   <g transform={'translate('+(-shift*.7)+' 0)'} fill="url(#omega-mesh)" stroke={part===2?'#ff5a61':stroke} strokeWidth="2"><path d="M100 270V130L390 180V320Z"/><path d="M390 320V180L530 90V230Z"/></g>
   <g fill="none" stroke={part===1?'#ff5a61':stroke} strokeWidth="5" strokeLinecap="round"><path d="M100 270V130M245 295V155M390 320V180M530 230V90M240 180V40M460 275V135"/></g>
   <g transform={'translate(0 '+(-shift)+')'} fill={blueprint?'none':'#313d47'} fillOpacity=".7" stroke={part===0?'#ff5a61':stroke} strokeWidth="4"><path d="M100 130L390 180 530 90 240 40Z"/><path d="M100 130L165 56 455 106 390 180M240 40L305 10 595 60 530 90M165 56L305 10M455 106L595 60M245 155L310 81 450 35M460 135L525 83"/></g>
  </svg></div><div className="omega-lab-controls"><div className="omega-actions"><button type="button" className="btn-secondary" aria-pressed={blueprint} onClick={()=>setBlueprint(v=>!v)}>{blueprint?'Blueprint view':'Material view'}</button><button type="button" className="btn-secondary" aria-pressed={night} onClick={()=>setNight(v=>!v)}>{night?'Night lighting':'Day lighting'}</button></div>
  <label className="omega-range-label" htmlFor="omega-explode">Separate components <span>{explode}%</span></label><input id="omega-explode" className="omega-range" type="range" min={0} max={100} value={explode} onChange={e=>setExplode(Number(e.target.value))}/><div className="omega-parts">{parts.map((p,i)=><button key={p.name} type="button" aria-pressed={part===i} onClick={()=>setPart(i)}>{p.name}</button>)}</div><p aria-live="polite" className="omega-detail">{parts[part].detail}</p><p className="omega-note">Illustrative 2D projection of an enclosure. Not an engineered drawing or design configurator.</p></div></div>
}
