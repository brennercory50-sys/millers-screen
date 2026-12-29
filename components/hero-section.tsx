import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

interface HeroSectionProps {
 headline:string
 headlineLine2?:string
 subheadline:string
 image:string
 ctaPrimary?:{label:string;href:string}
 ctaSecondary?:{label:string;href:string}
 trustBullets?:string[]
 isHomepage?:boolean
 urgencyBadge?:string
}

export default function HeroSection({headline,headlineLine2,subheadline,image,ctaPrimary,ctaSecondary,trustBullets,isHomepage,urgencyBadge}:HeroSectionProps){
 return <section className="omega-hero omega-service-hero" aria-label={headline}>
   <Image src={image} alt="" fill sizes="100vw" priority className="omega-hero-photo"/>
   <div className="omega-shade"/>
   <div className="omega-shell omega-hero-copy">
     <p className="omega-kicker">Miller’s Screen &amp; Repair</p>
     <h1 className="omega-display">{headline}{headlineLine2&&<span>{headlineLine2}</span>}</h1>
     <p className="omega-intro">{subheadline}</p>
     {trustBullets?.length ? <div className="flex flex-wrap gap-3 mb-6">{trustBullets.map((bullet,i)=><span key={i} className="flex gap-2 items-center text-sm font-medium text-text-primary"><CheckCircle size={17} className="text-red-300 shrink-0" aria-hidden="true"/>{bullet}</span>)}</div>:null}
     {isHomepage&&urgencyBadge&&<p className="mb-4 text-sm">{urgencyBadge}</p>}
     <div className="omega-actions">{ctaPrimary&&<Link href={ctaPrimary.href} className="btn-primary">{ctaPrimary.label}<ArrowRight size={18} aria-hidden="true"/></Link>}{ctaSecondary&&<Link href={ctaSecondary.href} className="btn-secondary">{ctaSecondary.label}</Link>}</div>
   </div>
 </section>
}
