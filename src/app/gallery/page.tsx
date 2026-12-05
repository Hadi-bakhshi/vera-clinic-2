"use client";
import {useState} from "react"; import {X} from "lucide-react";
import {galleryItems} from "@/data/clinic"; import {PageHero} from "@/components/site";
export default function Page(){
 const [f,setF]=useState("all"); const [sel,setSel]=useState<any>(null);
 const list=f==="all"?galleryItems:galleryItems.filter(g=>g.cat===f);
 return <div><PageHero crumb="گالری" title="گالری کلینیک ورا" desc="نگاهی به فضای کلینیک، تجهیزات و محیط ارائه خدمات. تصاویر خدمات با رضایت مراجعان منتشر می‌شوند و نتیجه درمانی خاصی را تضمین نمی‌کنند."/>
 <section className="max-w-7xl mx-auto px-4 py-12">
  <div className="flex gap-2 mb-8 flex-wrap">{[["all","همه"],["clinic","محیط کلینیک و تجهیزات"],["service","خدمات و درمان"]].map(([k,t])=><button key={k} onClick={()=>setF(k)} className={`rounded-full px-5 py-2.5 text-sm font-bold border ${f===k?"bg-[#35483D] text-white":"bg-white border-[#DAD5CA]"}`}>{t}</button>)}</div>
  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">{list.map(g=><button key={g.id} onClick={()=>setSel(g)} className="relative rounded-2xl overflow-hidden group text-right">
   <img src={g.image} alt={g.title} className="h-56 md:h-64 w-full object-cover group-hover:scale-105 transition duration-500"/>
   <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white font-bold text-sm p-4 pt-10">{g.title}</span></button>)}</div>
 </section>
 {sel&&<div className="fixed inset-0 z-[80] bg-black/85 grid place-items-center p-4" onClick={()=>setSel(null)}>
   <div className="max-w-3xl w-full" onClick={e=>e.stopPropagation()}><img src={sel.image} alt={sel.title} className="w-full max-h-[75vh] object-contain rounded-2xl"/>
   <div className="flex justify-between items-center mt-3 text-white"><p className="font-bold">{sel.title}</p><button onClick={()=>setSel(null)} className="p-2 bg-white/15 rounded-full" aria-label="بستن"><X/></button></div></div></div>}
 </div>;
}
