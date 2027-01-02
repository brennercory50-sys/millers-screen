import Image, { getImageProps } from 'next/image'
import Link from 'next/link'
import type React from 'react'
import { ArrowRight, Play } from 'lucide-react'
import HeroDrone from './hero-drone'

const shared={alt:'',sizes:'100vw',priority:true} as const

export default function HomeHero() {
 const {props:phone}=getImageProps({...shared,src:'/images/megaview-drone-poster.jpg',width:1116,height:628})
 const {props:wide}=getImageProps({...shared,src:'/images/pool-1.jpg',width:1920,height:1080})
 return <section className="omega-hero" aria-labelledby="omega-hero-title">
   <div className="omega-hero-media" data-parallax="0.18"><picture>
    {/* Phones open on the first frame of the drone clip so the video fades in without a jump. */}
    <source media="(max-width: 767px)" srcSet={phone.srcSet} sizes="100vw"/>
    {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
    <img {...wide} alt="" className="omega-hero-photo omega-hero-photo-home"/>
   </picture></div>
   <HeroDrone/>
   <div className="omega-shade"/>
   <div className="omega-hero-grid" aria-hidden="true"><i/></div>
   <div className="omega-hero-beam" aria-hidden="true"/>
   <div className="omega-shell omega-hero-copy">
    <div className="omega-brand-entrance" aria-hidden="true"><span className="omega-brand-rail"/><Image src="/logo.png" alt="" width={140} height={40}/><span className="omega-brand-rail"/></div>
    <p className="omega-kicker omega-enter" style={{'--i':1} as React.CSSProperties}>Custom aluminum construction · Volusia County</p>
    <h1 id="omega-hero-title" className="omega-display omega-rise"><i><b>Outdoor living</b></i> <span><b>redefined.</b></span></h1>
    <p className="omega-intro omega-enter" style={{'--i':4} as React.CSSProperties}>Custom pool enclosures, screen rooms, rescreening and repairs. Discover the possibilities for your Florida home.</p>
    <div className="omega-actions omega-enter" style={{'--i':5} as React.CSSProperties}><Link href="/contact#form" className="btn-primary">Start your project <ArrowRight size={19} aria-hidden="true"/></Link><Link href="/showcase" className="btn-secondary"><Play size={17} aria-hidden="true"/> Explore our work</Link></div>
   </div>
   <a href="#omega-next" className="omega-scroll-cue" aria-label="Scroll to explore"><i aria-hidden="true"/></a>
 </section>
}
