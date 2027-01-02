'use client'
// Phone-only hero footage: real Miller's Screen drone video of a completed MegaView enclosure.
// The poster beneath is the server-rendered hero image, so nothing depends on this loading.
// Skipped for reduced motion, Save-Data and larger screens (the source is not sharp enough there).
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export default function HeroDrone(){
 const video=useRef<HTMLVideoElement>(null),userPaused=useRef(false)
 const [enabled,setEnabled]=useState(false),[showing,setShowing]=useState(false),[paused,setPaused]=useState(false)
 useEffect(()=>{
  const phone=window.matchMedia('(max-width: 767px)'),still=window.matchMedia('(prefers-reduced-motion: reduce)')
  const saveData=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData
  const decide=()=>setEnabled(phone.matches&&!still.matches&&!saveData)
  // Wait for the page itself to finish so the clip never competes with the first paint.
  const start=()=>{decide();phone.addEventListener('change',decide);still.addEventListener('change',decide)}
  if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true})
  return()=>{window.removeEventListener('load',start);phone.removeEventListener('change',decide);still.removeEventListener('change',decide)}
 },[])
 useEffect(()=>{
  const el=video.current
  if(!enabled||!el){setShowing(false);return}
  el.muted=true
  const io=new IntersectionObserver(e=>{if(e[0]?.isIntersecting&&!userPaused.current)el.play().catch(()=>{});else el.pause()},{threshold:.15})
  io.observe(el)
  return()=>io.disconnect()
 },[enabled])
 if(!enabled)return null
 const toggle=()=>{const el=video.current;if(!el)return;if(el.paused){userPaused.current=false;el.play().catch(()=>{})}else{userPaused.current=true;el.pause()}}
 return <>
  <video ref={video} className="omega-hero-drone" data-showing={showing||undefined} src="/videos/megaview-drone-loop.mp4" muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} onPlaying={()=>{setShowing(true);setPaused(false)}} onPause={()=>setPaused(true)}/>
  {showing&&<button type="button" className="omega-drone-toggle" onClick={toggle} aria-label={paused?'Play background video':'Pause background video'}>{paused?<Play size={15} aria-hidden="true"/>:<Pause size={15} aria-hidden="true"/>}</button>}
 </>
}
