'use client'
// Phones: a swipeable row with position dots. Larger screens: the same markup is a plain grid (CSS only).
import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function ProjectSwiper({children,count,label}:{children:ReactNode,count:number,label:string}){
 const track=useRef<HTMLDivElement>(null)
 const [index,setIndex]=useState(0)
 useEffect(()=>{
  const el=track.current;if(!el)return
  let frame=0
  const read=()=>{frame=0;const first=el.children[0] as HTMLElement|undefined,second=el.children[1] as HTMLElement|undefined;if(!first||!second)return
   const step=second.offsetLeft-first.offsetLeft;if(step<=0)return
   const end=el.scrollLeft+el.clientWidth>=el.scrollWidth-4
   setIndex(end&&el.scrollLeft>4?count-1:Math.min(count-1,Math.round(el.scrollLeft/step)))}
  const onScroll=()=>{if(!frame)frame=requestAnimationFrame(read)}
  el.addEventListener('scroll',onScroll,{passive:true})
  return()=>{el.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame)}
 },[count])
 const go=(i:number)=>{const el=track.current,item=el?.children[i] as HTMLElement|undefined,first=el?.children[0] as HTMLElement|undefined;if(!el||!item||!first)return
  el.scrollTo({left:item.offsetLeft-first.offsetLeft,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 return <div role="group" aria-label={label} className="omega-swiper">
  <div ref={track} className="omega-projects">{children}</div>
  <div className="omega-dots">{Array.from({length:count},(_,i)=><button key={i} type="button" onClick={()=>go(i)} aria-label={`Show ${label.toLowerCase()} ${i+1} of ${count}`} aria-current={i===index?'true':undefined}><i/></button>)}</div>
 </div>
}
