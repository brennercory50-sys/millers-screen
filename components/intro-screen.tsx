import { projectModel } from '@/lib/enclosure-model'

// First-visit intro (MS-08). Shown once per browser session, about two seconds, and never
// under reduced motion. It is hidden unless the inline script in app/layout.tsx opts in, is
// purely decorative (aria-hidden, pointer-events: none) and removes itself with CSS alone,
// so the page underneath is loaded, readable by assistive technology and clickable throughout.
export const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('omega-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.intro='skip'}else{sessionStorage.setItem('omega-intro','1');d.dataset.intro='play'}}catch(e){document.documentElement.dataset.intro='skip'}`

export default function IntroScreen(){
 const model=projectModel(35,0)
 return <div className="omega-intro-screen" aria-hidden="true">
  <div className="omega-intro-half omega-intro-left"/>
  <div className="omega-intro-half omega-intro-right"/>
  <div className="omega-intro-core">
   <svg viewBox="60 40 500 300" focusable="false">
    {model.segments.map((s,i)=><line key={i} x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} pathLength={1} className={s.part==='roof'?'omega-intro-roof':undefined} style={{animationDelay:(i*16)+'ms'}}/>)}
   </svg>
   {/* Plain img: this is decoration that must paint immediately without competing for image priority. */}
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img className="omega-intro-logo" src="/logo.png" alt="" width={231} height={128}/>
   <div className="omega-intro-rail"><i/></div>
   <p>Custom aluminum construction · Volusia County</p>
  </div>
 </div>
}
