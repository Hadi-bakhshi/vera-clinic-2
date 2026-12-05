"use client";
import {useState} from "react"; import Link from "next/link";
import {faqs} from "@/data/clinic"; import {PageHero, btnP} from "@/components/site";
export default function Page(){
 const [cat,setCat]=useState(faqs[0].cat); const cur=faqs.find(f=>f.cat===cat)||faqs[0];
 return <div><PageHero crumb="راهنما" title="پرسش‌های پرتکرار" desc="پاسخ پرسش‌های رایج درباره نوبت‌دهی، خدمات، پرداخت و پورتال بیمار ورا."/>
 <section className="max-w-4xl mx-auto px-4 py-12">
  <div className="flex gap-2 flex-wrap mb-8 justify-center">{faqs.map(f=><button key={f.cat} onClick={()=>setCat(f.cat)} className={`rounded-full px-5 py-2.5 text-sm font-bold border ${cat===f.cat?"bg-[#35483D] text-white":"bg-white border-[#DAD5CA]"}`}>{f.cat}</button>)}</div>
  <div className="space-y-3">{cur.items.map(([q,a])=><details key={q} className="bg-white border border-[#DAD5CA] rounded-2xl p-5 group"><summary className="font-extrabold cursor-pointer list-none flex justify-between">{q}<span className="text-[#B89B70] group-open:rotate-45 transition inline-block">+</span></summary><p className="text-stone-500 leading-8 mt-3 text-[15px]">{a}</p></details>)}</div>
  <div className="bg-[#35483D] text-white rounded-3xl p-7 mt-10 flex flex-wrap justify-between items-center gap-4"><div><h3 className="font-extrabold">پاسخ پرسش‌تان را پیدا نکردید؟</h3><p className="text-sm text-[#DAD5CA] mt-1">از طریق فرم تماس یا درخواست مشاوره آنلاین با ما در ارتباط باشید.</p></div><div className="flex gap-2"><Link href="/contact" className="bg-[#B89B70] text-[#243329] font-bold rounded-full px-5 py-2.5 text-sm">تماس با ما</Link><Link href="/consultation" className="border border-white/50 font-bold rounded-full px-5 py-2.5 text-sm">مشاوره آنلاین</Link></div></div>
 </section></div>;
}
