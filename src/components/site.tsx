"use client";
import Link from "next/link"; import {usePathname} from "next/navigation"; import {useState} from "react";
import {CalendarCheck, Menu, X, User, Phone, MapPin, Clock, Camera, Send, Globe} from "lucide-react";
import {clinic} from "@/data/clinic";
const nav=[["/","صفحه اصلی"],["/about","درباره ورا"],["/specialties","تخصص‌ها"],["/services","خدمات"],["/doctors","پزشکان"],["/gallery","گالری"],["/articles","مقالات"],["/contact","تماس با ما"]];
export function Header(){
  const [open,setOpen]=useState(false); const p=usePathname();
  if(p?.startsWith("/dashboard")||p?.startsWith("/auth")) return null;
  return <header className="sticky top-0 z-50 bg-[#F4F0E7]/90 backdrop-blur border-b border-[#DAD5CA]">
    <div className="max-w-7xl mx-auto px-4 h-[72px] flex items-center justify-between gap-3">
      <Link href="/" className="flex items-center gap-2 shrink-0"><span className="w-10 h-10 rounded-full bg-[#35483D] text-[#F4F0E7] grid place-items-center font-bold" dir="ltr">VÉ</span><span className="leading-tight"><b className="block text-[#35483D]" dir="ltr">VÉRA Clinic</b><small className="text-stone-500">کلینیک ورا</small></span></Link>
      <nav className="hidden lg:flex items-center gap-5 text-[15px]">{nav.map(([h,t])=><Link key={h} href={h} className={p===h?"text-[#35483D] font-bold border-b-2 border-[#B89B70] pb-1":"text-stone-600 hover:text-[#35483D]"}>{t}</Link>)}</nav>
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="hidden sm:flex items-center gap-1.5 border border-[#35483D] text-[#35483D] rounded-full px-4 py-2 text-sm hover:bg-[#35483D] hover:text-white transition"><User size={16}/>حساب بیمار</Link>
        <Link href="/appointment" className="flex items-center gap-1.5 bg-[#35483D] text-white rounded-full px-4 py-2 text-sm hover:bg-[#243329] transition"><CalendarCheck size={16}/>رزرو نوبت</Link>
        <button onClick={()=>setOpen(!open)} className="lg:hidden p-2" aria-label="منو">{open?<X/>:<Menu/>}</button>
      </div>
    </div>
    {open&&<div className="lg:hidden border-t border-[#DAD5CA] bg-[#F4F0E7] px-4 py-3 flex flex-col gap-1">{nav.map(([h,t])=><Link key={h} href={h} onClick={()=>setOpen(false)} className="py-2.5 border-b border-[#DAD5CA]/60 text-[15px]">{t}</Link>)}<Link href="/dashboard" onClick={()=>setOpen(false)} className="py-2.5 font-bold text-[#35483D]">ورود به حساب بیمار</Link></div>}
  </header>;
}
export function Footer(){
  const p=usePathname(); if(p?.startsWith("/dashboard")||p?.startsWith("/auth")) return null;
  return <footer className="bg-[#35483D] text-[#EDE8DB] mt-0">
    <div className="max-w-7xl mx-auto px-4 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm leading-7">
      <div><b className="text-xl" dir="ltr">VÉRA Clinic</b><p className="mt-3 text-[#CFC9B8]">کلینیک چندتخصصی ورا در شمال تهران؛ جایی که زیبایی و سلامت، با رویکردی علمی، آرام و شخصی‌سازی‌شده در کنار هم قرار می‌گیرند.</p>
      <div className="flex gap-2 mt-4">{[Camera,Send,Globe].map((I,i)=><a key={i} href="#" aria-label="شبکه اجتماعی" className="w-9 h-9 rounded-full border border-white/25 grid place-items-center hover:bg-[#B89B70] transition"><I size={16}/></a>)}</div></div>
      <div><h4 className="font-bold mb-3 text-white">دسترسی سریع</h4>{nav.map(([h,t])=><Link key={h} href={h} className="block hover:text-[#D6C29D]">{t}</Link>)}<Link href="/faq" className="block hover:text-[#D6C29D]">پرسش‌های پرتکرار</Link><Link href="/consultation" className="block hover:text-[#D6C29D]">مشاوره آنلاین</Link></div>
      <div><h4 className="font-bold mb-3 text-white">تخصص‌ها</h4>{["پوست و مو","زیبایی و جوانسازی","لیزر","تغذیه و تناسب اندام","دندانپزشکی زیبایی","پزشکی عمومی"].map(t=><span key={t} className="block">{t}</span>)}</div>
      <div><h4 className="font-bold mb-3 text-white">تماس با ورا</h4>
        <p className="flex gap-2"><MapPin size={16} className="shrink-0 mt-1"/>{clinic.address}</p>
        <p className="flex gap-2 items-center"><Phone size={16}/><span dir="ltr">{clinic.phone}</span></p>
        <p className="flex gap-2 items-center"><Clock size={16}/>{clinic.hours}</p>
        <p dir="ltr" className="text-left sm:text-right">{clinic.email}</p></div>
    </div>
    <div className="border-t border-white/15 py-4 text-center text-xs text-[#CFC9B8]">© ۱۴۰۵ کلینیک ورا — تمامی حقوق محفوظ است. · <Link href="/faq" className="underline">حریم خصوصی و قوانین</Link></div>
  </footer>;
}
export function PageHero({title,desc,crumb}:{title:string;desc?:string;crumb?:string}){
  return <section className="bg-[#35483D] text-white"><div className="max-w-7xl mx-auto px-4 py-14">
    {crumb&&<p className="text-[#D6C29D] text-sm mb-3">{crumb}</p>}<h1 className="text-3xl md:text-[42px] font-extrabold leading-snug">{title}</h1>{desc&&<p className="mt-3 text-[#DAD5CA] max-w-2xl leading-8">{desc}</p>}</div></section>;
}
export function SectionHead({kicker,title,desc}:{kicker?:string;title:string;desc?:string}){
  return <div className="text-center max-w-2xl mx-auto mb-10">{kicker&&<p className="text-[#B89B70] font-bold text-sm tracking-wide mb-2">{kicker}</p>}<h2 className="text-2xl md:text-[32px] font-extrabold text-[#292C29] leading-snug">{title}</h2>{desc&&<p className="mt-3 text-stone-500 leading-8">{desc}</p>}</div>;
}
export const btnP="inline-flex items-center justify-center gap-2 bg-[#35483D] text-white rounded-full px-6 py-3 text-sm font-bold hover:bg-[#243329] transition disabled:opacity-50";
export const btnO="inline-flex items-center justify-center gap-2 border border-[#35483D] text-[#35483D] rounded-full px-6 py-3 text-sm font-bold hover:bg-[#35483D] hover:text-white transition";
export const inputCls="w-full border border-[#DAD5CA] bg-white rounded-xl px-4 py-3 text-[15px] placeholder:text-stone-400";
export const labelCls="block text-sm font-bold mb-1.5 text-[#292C29]";
export const cardCls="bg-white border border-[#DAD5CA] rounded-2xl overflow-hidden hover:shadow-[0_12px_32px_rgba(53,72,61,.10)] transition";
