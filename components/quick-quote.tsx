'use client'
// Three-step quote sheet opened from the sticky phone bar. Posts to the same /api/leads endpoint and
// server validation as the full forms; the bar's link to the contact form stays as the no-JavaScript path.
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle, Phone, X } from 'lucide-react'
import { LEAD_PROJECT_TYPES } from '@/lib/validations'
import { track, getStoredUtm } from '@/lib/analytics'

const PREVIEW=process.env.NEXT_PUBLIC_PREVIEW_MODE==='true'
const empty={projectType:'',city:'',fullName:'',phone:'',email:''}
const titles=['What do you need?','Where is the project?','How do we reach you?']

export default function QuickQuote({open,onClose}:{open:boolean,onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null),busy=useRef(false),moved=useRef(false)
 const [step,setStep]=useState(0),[form,setForm]=useState(empty)
 const [status,setStatus]=useState<'idle'|'loading'|'success'>('idle'),[error,setError]=useState('')
 useEffect(()=>{const el=dialog.current;if(!el)return;if(open&&!el.open){el.showModal();track('form_start',{form_id:'quick_quote'})}else if(!open&&el.open)el.close()},[open])
 // Move focus to each new step's heading so screen readers and keyboards follow along.
 useEffect(()=>{if(moved.current)heading.current?.focus()},[step,status])
 const set=(k:keyof typeof empty,v:string)=>{setError('');setForm(f=>({...f,[k]:v}))}
 const go=(n:number)=>{moved.current=true;setError('');setStep(n)}
 const close=()=>{if(status==='success'){setForm(empty);setStep(0);setStatus('idle')}moved.current=false;onClose()}
 const submit=async(e:React.FormEvent)=>{
  e.preventDefault()
  if(step===1){go(2);return}
  if(step!==2||busy.current||PREVIEW)return
  if(form.phone.replace(/\D/g,'').length<10){setError('Please enter a 10-digit phone number.');return}
  busy.current=true;setStatus('loading');setError('')
  track('form_submit',{form_id:'quick_quote',project_type:form.projectType})
  try{
   const res=await fetch('/api/leads',{method:'POST',signal:AbortSignal.timeout(20000),headers:{'Content-Type':'application/json'},body:JSON.stringify({fullName:form.fullName.trim(),phone:form.phone.trim(),email:form.email.trim(),projectType:form.projectType,city:form.city.trim(),message:'',source:'quick_quote',utm:getStoredUtm()})})
   const result=await res.json().catch(()=>null)
   if(!res.ok||result?.success!==true)throw new Error(result?.message??'We could not send that. Please try again.')
   track('generate_lead',{form_id:'quick_quote',project_type:form.projectType,value:1,currency:'USD'})
   moved.current=true;setStatus('success')
  }catch(err){
   setStatus('idle')
   setError(err instanceof Error&&err.name==='Error'?err.message:'We could not send that. Check your connection and try again.')
  }finally{busy.current=false}
 }
 return <dialog ref={dialog} className="quick-quote" aria-labelledby="quick-quote-title" onClose={close} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
  <div className="quick-quote-body">
   <div className="quick-quote-top"><p>{status==='success'?'Request sent':`Free quote · ${step+1} of 3`}</p><button type="button" onClick={()=>dialog.current?.close()} aria-label="Close quote form"><X size={20} aria-hidden="true"/></button></div>
   <div className="quick-quote-rail" aria-hidden="true"><i style={{transform:`scaleX(${status==='success'?1:(step+1)/3})`}}/></div>
   {status==='success'?<div className="quick-quote-done"><CheckCircle size={46} aria-hidden="true"/><h2 id="quick-quote-title" ref={heading} tabIndex={-1}>Got it, thank you.</h2><p>The Miller’s team will review your request. Need an answer sooner?</p><a href="tel:386-756-8770" className="btn-primary"><Phone size={18} aria-hidden="true"/> Call 386-756-8770</a></div>
   :<form onSubmit={submit}>
    <h2 id="quick-quote-title" ref={heading} tabIndex={-1}>{titles[step]}</h2>
    {step===0&&<div className="quick-quote-options">{LEAD_PROJECT_TYPES.map(t=><button key={t} type="button" aria-pressed={form.projectType===t} onClick={()=>{set('projectType',t);go(1)}}>{t}</button>)}</div>}
    {step===1&&<label>City or ZIP code <span>(optional)</span><input name="city" value={form.city} onChange={e=>set('city',e.target.value)} autoComplete="postal-code" maxLength={100} placeholder="Port Orange or 32127"/></label>}
    {step===2&&<><label>Name<input name="fullName" required maxLength={100} value={form.fullName} onChange={e=>set('fullName',e.target.value)} autoComplete="name"/></label><label>Phone<input name="phone" type="tel" required maxLength={20} value={form.phone} onChange={e=>set('phone',e.target.value)} autoComplete="tel"/></label><label>Email<input name="email" type="email" required value={form.email} onChange={e=>set('email',e.target.value)} autoComplete="email"/></label></>}
    {error&&<p role="alert" className="quick-quote-error">{error} You can also call <a href="tel:386-756-8770">386-756-8770</a>.</p>}
    {step===2&&PREVIEW&&<p className="quick-quote-note">Preview site: sending is turned off here.</p>}
    {step>0&&<div className="quick-quote-actions"><button type="button" className="btn-secondary" onClick={()=>go(step-1)}><ArrowLeft size={18} aria-hidden="true"/> Back</button><button type="submit" className="btn-primary" disabled={status==='loading'||(step===2&&PREVIEW)}>{step===1?'Next':status==='loading'?'Sending…':'Get my free quote'} <ArrowRight size={18} aria-hidden="true"/></button></div>}
   </form>}
  </div>
 </dialog>
}
