"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, MessageCircle, Phone, MapPin, Mail, Users, GraduationCap, ClipboardList, Store, TrendingUp, Briefcase, Search, Handshake, HelpCircle } from "lucide-react";

const services = [
 {label:"Recruitment and staffing", title:"Find qualified staff", icon:Users, options:["Hair stylists","Nail technicians","Barbers","Spa therapists","Managers or receptionists","Multiple positions","Other roles"]},
 {label:"Business assessment or audit", title:"Assess my business", icon:Search, options:["Profitability and sales","Operations and service quality","Staff performance","Full business assessment","Not sure yet"]},
 {label:"Beauty business setup and launch", title:"Start or expand a salon", icon:Store, options:["New salon or spa","Barbershop","Nail or beauty studio","Expansion","Investment planning"]},
 {label:"Business systems and documentation", title:"Business systems", icon:ClipboardList, options:["HR policies and contracts","SOPs and checklists","Stock and cash controls","Complete business systems"]},
 {label:"Training and staff development", title:"Train my team", icon:GraduationCap, options:["Customer service","Sales and upselling","Leadership and management","Technical or product training"]},
 {label:"Digital growth and visibility", title:"Branding & marketing", icon:TrendingUp, options:["Website and online presence","Brand identity","Social media","Digital advertising"]},
 {label:"Management consulting", title:"Management support", icon:Briefcase, options:["Business strategy","Operational management","Financial planning","Ongoing support"]},
 {label:"Partnership or event", title:"Events and partnerships", icon:Handshake, options:["Event enquiry","Training partnership","Product or brand partnership","Other partnership"]},
 {label:"Other", title:"Other enquiries", icon:HelpCircle, options:["General consultation","Other enquiry"]}
];
const field = "w-full min-h-[48px] rounded-lg border border-[#071b33]/20 bg-white px-3.5 py-3 text-base text-[#071b33] outline-none focus:border-[#a45c70] focus:ring-2 focus:ring-[#d9a3af]/40";
const optionClass = "group flex min-h-[58px] w-full items-center gap-2.5 rounded-xl border border-[#071b33]/15 bg-white px-3 py-3 text-left text-[14px] leading-snug font-semibold text-[#071b33] hover:border-[#a45c70] hover:bg-[#fbf4f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a45c70] sm:text-base";

function normalizedPhone(value: string): string | null {
 const compact=value.trim().replace(/[\s()-]/g,"");
 if (/^0[1-9]\d{8}$/.test(compact)) return "+254"+compact.slice(1);
 if (/^254[1-9]\d{8}$/.test(compact)) return "+"+compact;
 if (/^\+254[1-9]\d{8}$/.test(compact)) return compact;
 if (/^\+254/.test(compact)) return null;
 if (/^\+[1-9]\d{6,14}$/.test(compact)) return compact;
 return null;
}

export default function ContactClient() {
 const [step,setStep]=useState(0);
 const [service,setService]=useState("");
 const [detail,setDetail]=useState("");
 const [name,setName]=useState("");
 const [phone,setPhone]=useState("");
 const [business,setBusiness]=useState("");
 const [message,setMessage]=useState("");
 const [prepared,setPrepared]=useState(false);
 const [error,setError]=useState("");
 const heading=useRef<HTMLHeadingElement>(null);
 const moved=useRef(false);
 const selected=services.find(s=>s.label===service);

 useEffect(()=>{
  const requested=new URLSearchParams(window.location.search).get("service");
  if(requested && services.some(s=>s.label===requested)){setService(requested);setStep(1);}
 },[]);
 useEffect(()=>{if(moved.current){heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:"nearest"});}},[step]);
 function move(next:number){moved.current=true;setStep(next);}
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const validPhone=normalizedPhone(phone);
  if(!name.trim()){setError("Please enter your full name.");return;}
  if(!validPhone){setError("Enter a valid Kenyan number or an international number with its country code.");return;}
  setError("");
  const text=["Hello Salons Assured Kenya,","I would like to make a business enquiry.","","Name: "+name.trim(),"Phone: "+validPhone,"Service: "+service,"Requirement: "+detail,business.trim()?"Business: "+business.trim():"",message.trim()?"Additional details: "+message.trim():""].filter(Boolean).join("\n");
  const url="https://wa.me/254715500268?text="+encodeURIComponent(text);
  setPrepared(true);
  window.location.assign(url);
 }
 return (
  <main id="top" data-sak-contact className="bg-[#f8f5f3] text-[#071b33]">
   <style>{`body:has([data-sak-contact]) #sak-footer-promo { display: none; }`}</style>
   <section className="mx-auto grid max-w-[1240px] gap-5 px-4 pb-8 pt-5 sm:px-8 sm:pb-12 sm:pt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-14 lg:gap-y-5">
    <header className="min-w-0 lg:col-start-1 lg:row-start-1 lg:pt-6">
     <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#925366]">Contact Salons Assured</p>
     <h1 className="mt-2 [font-family:var(--font-display)] text-[clamp(34px,5.4vw,66px)] font-semibold leading-[0.98] tracking-[-0.045em]">Let's talk about <span className="italic text-[#925366]">your business.</span></h1>
     <p className="mt-2 max-w-md text-sm leading-relaxed text-[#071b33]/75 sm:text-base">Tell us what you need in three quick steps. We'll guide you to the right support.</p>
    </header>
    <div id="enquiry" className="min-w-0 scroll-mt-28 rounded-2xl border border-[#071b33]/10 bg-white p-4 shadow-[0_12px_50px_rgba(7,27,51,0.07)] sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-8">
     <div className="flex items-center justify-between text-xs font-bold"><span className="uppercase tracking-[0.13em] text-[#925366]">Business enquiry</span><span>Step {step+1} of 3</span></div>
     <div className="mt-3 flex gap-1.5" aria-hidden="true">{[0,1,2].map(n=><span key={n} className={"h-1.5 flex-1 rounded-full "+(n<=step?"bg-[#a45c70]":"bg-[#071b33]/10")}/>)}</div>
     <h2 ref={heading} tabIndex={-1} className="mt-4 scroll-mt-28 [font-family:var(--font-display)] text-[32px] font-semibold leading-none tracking-[-0.035em] outline-none sm:text-[42px]">{step===0?"How can we help?":step===1?"What do you need?":"How can we reach you?"}</h2>
     <p className="mb-3 mt-2 text-sm leading-relaxed text-[#071b33]/70">{step===0?"Choose a service to get started.":step===1?selected?.title:"Enter your details to prepare your WhatsApp enquiry."}</p>
     {step===0 && <div className="grid auto-rows-fr grid-cols-1 gap-2 min-[360px]:grid-cols-2">{services.map(s=>{const Icon=s.icon;return <button type="button" key={s.label} className={optionClass+" min-h-[64px] min-[360px]:last:col-span-2"} onClick={()=>{if(service!==s.label)setDetail("");setService(s.label);move(1);}}><Icon size={19} className="shrink-0 text-[#925366]"/><span className="flex-1">{s.title}</span><ChevronRight size={16} className="hidden shrink-0 text-[#925366] sm:block"/></button>;})}</div>}
     {step===1 && <div className="grid gap-2">{selected?.options.map(o=><button type="button" key={o} className={optionClass} onClick={()=>{setDetail(o);move(2);}}><span className="flex-1">{o}</span><ChevronRight size={17} className="text-[#925366]"/></button>)}</div>}
     {step===2 && <form onSubmit={submit} className="space-y-3">
      <div className="rounded-lg bg-[#f8f5f3] px-3 py-2.5 text-sm"><span className="font-semibold">{selected?.title}</span><span className="block text-[#071b33]/70">{detail}</span></div>
      <label className="block text-sm font-semibold">Full name <span className="text-[#925366]">*</span><input className={field+" mt-1.5"} value={name} onChange={e=>{setName(e.target.value);setError("");}} required autoComplete="name" maxLength={100} placeholder="Your name"/></label>
      <label className="block text-sm font-semibold">Phone / WhatsApp <span className="text-[#925366]">*</span><input className={field+" mt-1.5"} type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={e=>{setPhone(e.target.value);setError("");}} required aria-describedby={error?"enquiry-error":undefined} maxLength={25} placeholder="e.g. 0712 345 678"/></label>
      <details className="border-t border-[#071b33]/10 pt-2"><summary className="min-h-[44px] cursor-pointer py-3 text-sm font-semibold">Add business details (optional)</summary><div className="space-y-3 pb-2"><label className="block text-sm font-semibold">Business name or location<input className={field+" mt-1.5"} value={business} onChange={e=>setBusiness(e.target.value)} maxLength={150} autoComplete="organization"/></label><label className="block text-sm font-semibold">Anything else?<textarea className={field+" mt-1.5 min-h-[88px]"} rows={3} value={message} onChange={e=>setMessage(e.target.value)} maxLength={1000}/></label></div></details>
      {error&&<p id="enquiry-error" role="alert" className="rounded-lg bg-[#fbf4f6] px-3 py-2 text-sm font-semibold text-[#8d3248]">{error}</p>}
      <button className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#071b33] px-4 text-sm font-bold text-white hover:bg-[#193550] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a45c70]" type="submit"><MessageCircle size={19}/> Continue to WhatsApp <ArrowRight size={18}/></button>
      <p className="text-xs leading-relaxed text-[#071b33]/70">Review and send your message in WhatsApp. Nothing is submitted until you send it there.</p>
      {prepared&&<p role="status" className="text-sm font-semibold">Your message is prepared. Please send it in WhatsApp to complete your enquiry.</p>}
     </form>}
     {step>0&&<button type="button" onClick={()=>move(step-1)} className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#071b33]"><ArrowLeft size={17}/> Back</button>}
     <div className="mt-4 border-t border-[#071b33]/10 pt-3 text-sm text-[#071b33]/75">Looking for a job? <a href="/job-seekers" className="inline-flex min-h-[44px] items-center font-bold text-[#925366] underline underline-offset-4">Career opportunities</a></div>
    </div>
    <aside aria-label="Direct contact details" className="min-w-0 rounded-xl border border-[#071b33]/10 bg-white/60 p-4 lg:col-start-1 lg:row-start-2 lg:rounded-none lg:border-x-0 lg:border-b-0 lg:bg-transparent lg:px-0 lg:pt-5">
     <p className="text-sm font-bold">Prefer to speak directly?</p>
     <div className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap">
      <a href="https://wa.me/254715500268" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#071b33] px-4 text-sm font-bold text-white"><MessageCircle size={17}/> WhatsApp</a>
      <a href="tel:+254715500268" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#071b33]/20 px-4 text-sm font-bold"><Phone size={17}/> Call us</a>
     </div>
     <div className="mt-5 space-y-4 border-t border-[#071b33]/10 pt-4 text-sm">
      <div className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-[#925366]"/><div className="min-w-0"><p className="font-semibold">Kwaheri Road, Runda, Nairobi</p><p className="mt-1 text-[#071b33]/75">Mon–Sat, 8 AM–6 PM</p><a href="https://www.google.com/maps/search/?api=1&query=Salons%20Assured%20Kenya%2C%20Kwaheri%20Road%2C%20Runda%2C%20Nairobi" className="inline-flex min-h-[44px] items-center gap-2 font-bold text-[#925366] underline underline-offset-4">Get directions <ArrowRight size={15}/></a></div></div>
      <a href="mailto:salonsassuredkenya@gmail.com" className="flex min-h-[44px] items-center gap-3"><Mail size={18} className="shrink-0 text-[#925366]"/><span className="min-w-0 break-all">salonsassuredkenya@gmail.com</span></a>
     </div>
    </aside>
   </section>
  </main>
 );
}
