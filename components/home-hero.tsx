import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'

export default function HomeHero() {
 return <section className="omega-hero" aria-labelledby="omega-hero-title">
   <Image src="/images/home-hero.jpg" alt="" fill priority sizes="100vw" className="omega-hero-photo"/>
   <div className="omega-shade"/>
   <div className="omega-shell omega-hero-copy">
    <p className="omega-kicker">Custom aluminum construction · Volusia County</p>
    <h1 id="omega-hero-title" className="omega-display">Outdoor living <span>redefined.</span></h1>
    <p className="omega-intro">Custom pool enclosures, screen rooms, rescreening and repairs. Discover the possibilities for your Florida home.</p>
    <div className="omega-actions"><Link href="/contact#form" className="btn-primary">Start your project <ArrowRight size={19} aria-hidden="true"/></Link><Link href="/showcase" className="btn-secondary"><Play size={17} aria-hidden="true"/> Explore our work</Link></div>
   </div>
 </section>
}
