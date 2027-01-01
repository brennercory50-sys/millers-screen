'use client'
// One lightweight motion controller for the whole site (MS-08).
// Markup opts in with data attributes, so content is fully visible without JavaScript
// and nothing here runs when the visitor prefers reduced motion.
//   data-reveal="up|flip|zoom|wipe"  one-time scroll entrance (style --i sets stagger order)
//   data-tilt                        pointer-driven 3D tilt with glare (mouse/pen only)
//   data-parallax="0.12"             scroll-linked vertical drift, exposed as --py
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function MotionRoot(){
 const pathname=usePathname()
 useEffect(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)')
  if(reduce.matches||!('IntersectionObserver' in window))return
  const root=document.documentElement
  const cleanups:(()=>void)[]=[]

  // Scroll entrances. Only elements still below the fold are hidden, so nothing visible ever flashes.
  const reveal=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){const el=e.target as HTMLElement;el.dataset.revealState='in';reveal.unobserve(el);window.setTimeout(()=>{if(el.dataset.revealState==='in')el.dataset.revealState='done'},2000)}},{rootMargin:'0px 0px -8% 0px',threshold:.08})
  const revealed=[...document.querySelectorAll<HTMLElement>('[data-reveal]')]
  for(const el of revealed){if(el.dataset.revealState)continue;if(el.getBoundingClientRect().top>window.innerHeight*.9){el.dataset.revealState='wait';reveal.observe(el)}else el.dataset.revealState='done'}
  cleanups.push(()=>{reveal.disconnect();for(const el of revealed)delete el.dataset.revealState})

  // Scroll progress + parallax, batched into one frame per scroll.
  const parallax=[...document.querySelectorAll<HTMLElement>('[data-parallax]')]
  const near=new Set<HTMLElement>()
  const watch=new IntersectionObserver(entries=>{for(const e of entries)e.isIntersecting?near.add(e.target as HTMLElement):near.delete(e.target as HTMLElement)},{rootMargin:'20% 0px'})
  parallax.forEach(el=>watch.observe(el))
  let frame=0
  const update=()=>{
   frame=0
   const max=root.scrollHeight-window.innerHeight
   root.style.setProperty('--scroll-progress',max>0?String(Math.min(1,window.scrollY/max)):'0')
   for(const el of near){const r=el.getBoundingClientRect(),speed=Number(el.dataset.parallax)||.1;el.style.setProperty('--py',((r.top+r.height/2-window.innerHeight/2)*-speed).toFixed(1)+'px')}
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
  schedule();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule)
  cleanups.push(()=>{cancelAnimationFrame(frame);watch.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);parallax.forEach(el=>el.style.removeProperty('--py'))})

  // 3D tilt for precise pointers only; touch devices keep plain cards.
  if(window.matchMedia('(hover: hover) and (pointer: fine)').matches){
   for(const el of document.querySelectorAll<HTMLElement>('[data-tilt]')){
    let raf=0,x=.5,y=.5
    const paint=()=>{raf=0;el.style.setProperty('--ry',((x-.5)*11).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-y)*9).toFixed(2)+'deg');el.style.setProperty('--gx',(x*100).toFixed(1)+'%');el.style.setProperty('--gy',(y*100).toFixed(1)+'%')}
    const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect();x=(e.clientX-r.left)/r.width;y=(e.clientY-r.top)/r.height;el.dataset.tilting='true';if(!raf)raf=requestAnimationFrame(paint)}
    const leave=()=>{cancelAnimationFrame(raf);raf=0;delete el.dataset.tilting;el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')}
    el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave)
    cleanups.push(()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);leave()})
   }
  }
  root.dataset.motion='on'
  cleanups.push(()=>{delete root.dataset.motion})
  return()=>cleanups.forEach(fn=>fn())
 },[pathname])
 return <div className="omega-progress" aria-hidden="true"/>
}
