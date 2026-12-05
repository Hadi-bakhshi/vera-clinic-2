"use client";
import Link from "next/link"; import {useState} from "react";
import {doctors, specialties, specTitle} from "@/data/clinic"; import {PageHero} from "@/components/site";
export default function Page(){
 const [f,setF]=useState("all"); const list=f==="all"?doctors:doctors.filter(d=>d.specialty===f);
 return <div><PageHero crumb="پزشکان" title="پزشکان کلینیک ورا" desc="تیم چندتخصصی ورا؛ برای هر پزشک می‌توانید حوزه تمرکز و روزهای حضور را ببینید و مستقیم نوبت بگیرید."/>
 <section className="max-w-7xl mx-auto px-4 py-12">
  <div className="flex gap-2 flex-wrap mb-8"><button onClick={()=>setF("all")} className={`rounded-full px-4 py-2 text-sm font-bold border ${f==="all"?"bg-[#35483D] text-white":"bg-white border-[#DAD5CA]"}`}>همه پزشکان</button>
  {specialties.map(s=><button key={s.slug} onClick={()=>setF(s.slug)} className={`rounded-full px-4 py-2 text-sm font-bold border ${f===s.slug?"bg-[#35483D] text-white":"bg-white border-[#DAD5CA]"}`}>{s.title}</button>)}</div>
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{list.map(d=><div key={d.slug} className="bg-white border border-[#DAD5CA] rounded-2xl overflow-hidden hover:shadow-lg transition">
   <img src={d.image} alt={d.name} className="h-72 w-full object-cover"/><div className="p-5">
   <h2 className="font-extrabold text-lg">{d.name}</h2><p className="text-[#B89B70] font-bold text-sm">{specTitle(d.specialty)}</p>
   <p className="text-stone-500 text-sm leading-7 mt-2 line-clamp-2">{d.bio}</p>
   <p className="text-xs text-stone-400 mt-2">روزهای حضور: {d.days}</p>
   <div className="flex gap-2 mt-4"><Link href={`/doctors/${d.slug}`} className="text-sm font-bold border border-[#DAD5CA] rounded-full px-4 py-2">پروفایل پزشک</Link><Link href="/appointment" className="text-sm font-bold bg-[#35483D] text-white rounded-full px-4 py-2">رزرو نوبت</Link></div>
  </div></div>)}</div>
 </section></div>;
}
