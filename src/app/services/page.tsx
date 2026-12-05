"use client";
import Link from "next/link"; import {useState} from "react";
import {services, specialties, priceLabel, specTitle} from "@/data/clinic"; import {PageHero, cardCls} from "@/components/site";
export default function Page(){
 const [f,setF]=useState("all"); const list=f==="all"?services:services.filter(s=>s.specialty===f);
 return <div><PageHero crumb="خدمات" title="خدمات کلینیک ورا" desc="تعرفه هر خدمت شفاف است؛ جایی که قیمت به معاینه وابسته باشد، پیش از رزرو به شما اطلاع داده‌ایم."/>
 <section className="max-w-7xl mx-auto px-4 py-12">
  <div className="flex gap-2 flex-wrap mb-8"><button onClick={()=>setF("all")} className={`rounded-full px-4 py-2 text-sm font-bold border ${f==="all"?"bg-[#35483D] text-white border-[#35483D]":"border-[#DAD5CA] bg-white"}`}>همه خدمات</button>
  {specialties.map(s=><button key={s.slug} onClick={()=>setF(s.slug)} className={`rounded-full px-4 py-2 text-sm font-bold border ${f===s.slug?"bg-[#35483D] text-white border-[#35483D]":"border-[#DAD5CA] bg-white"}`}>{s.title}</button>)}</div>
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{list.map(s=><div key={s.slug} className={cardCls}>
   <img src={s.image} alt={s.title} className="h-44 w-full object-cover"/><div className="p-5">
   <span className="text-xs bg-[#F4F0E7] text-[#35483D] font-bold rounded-full px-2.5 py-1">{specTitle(s.specialty)}</span>
   <h2 className="font-extrabold text-lg mt-2.5">{s.title}</h2><p className="text-stone-500 text-sm leading-7 mt-1.5 line-clamp-2">{s.desc}</p>
   <p className="text-sm mt-2 text-stone-400">مدت: {s.duration} · {s.needConsult}</p><p className="text-[#35483D] font-bold mt-2">{priceLabel(s)}</p>
   <div className="flex gap-2 mt-4"><Link href={`/services/${s.slug}`} className="text-sm font-bold border border-[#DAD5CA] rounded-full px-4 py-2">جزئیات</Link><Link href="/appointment" className="text-sm font-bold bg-[#35483D] text-white rounded-full px-4 py-2">رزرو نوبت</Link></div>
  </div></div>)}</div>{list.length===0&&<p className="text-center text-stone-400 py-10">خدمتی در این تخصص ثبت نشده است.</p>}
 </section></div>;
}
