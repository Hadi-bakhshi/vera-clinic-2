"use client";
import Link from "next/link"; import {useState} from "react"; import {Search} from "lucide-react";
import {articles} from "@/data/clinic"; import {PageHero, cardCls} from "@/components/site";
export default function Page(){
 const [q,setQ]=useState(""); const [cat,setCat]=useState("همه");
 const cats=["همه",...Array.from(new Set(articles.map(a=>a.cat)))];
 const list=articles.filter(a=>(cat==="همه"||a.cat===cat)&&(a.title.includes(q)||a.excerpt.includes(q)));
 return <div><PageHero crumb="مقالات" title="مجله سلامت ورا" desc="مطالب آموزشی تیم ورا برای تصمیم‌گیری آگاهانه‌تر. این مقالات جایگزین مشاوره پزشکی نیستند و پیش از انتشار بازبینی تخصصی می‌شوند."/>
 <section className="max-w-7xl mx-auto px-4 py-12">
  <div className="flex flex-col md:flex-row gap-3 mb-8"><label className="flex items-center gap-2 bg-white border border-[#DAD5CA] rounded-full px-4 flex-1"><Search size={17} className="text-stone-400"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="جستجو در مقالات…" className="py-3 flex-1 bg-transparent border-0 shadow-none" style={{boxShadow:"none"}}/></label>
  <div className="flex gap-2 flex-wrap">{cats.map(c=><button key={c} onClick={()=>setCat(c)} className={`rounded-full px-4 py-2 text-sm font-bold border ${cat===c?"bg-[#35483D] text-white":"bg-white border-[#DAD5CA]"}`}>{c}</button>)}</div></div>
  {list[0]&&<Link href={`/articles/${list[0].slug}`} className="grid md:grid-cols-2 bg-[#35483D] text-white rounded-3xl overflow-hidden mb-8"><img src={list[0].image} alt={list[0].title} className="h-64 md:h-full w-full object-cover"/><div className="p-8"><span className="text-[#D6C29D] text-sm font-bold">مقاله برگزیده · {list[0].cat}</span><h2 className="text-2xl font-extrabold leading-snug mt-3">{list[0].title}</h2><p className="text-[#DAD5CA] leading-8 mt-3">{list[0].excerpt}</p><p className="text-sm mt-4">{list[0].date} · {list[0].read} مطالعه · {list[0].author}</p></div></Link>}
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{list.map(a=><Link key={a.slug} href={`/articles/${a.slug}`} className={cardCls}><img src={a.image} alt={a.title} className="h-44 w-full object-cover"/><div className="p-5"><span className="text-xs text-[#B89B70] font-bold">{a.cat} · {a.date} · {a.read}</span><h3 className="font-extrabold leading-7 mt-2">{a.title}</h3><p className="text-stone-500 text-sm leading-7 mt-1.5 line-clamp-2">{a.excerpt}</p><p className="text-xs text-stone-400 mt-3">نویسنده: {a.author}</p></div></Link>)}</div>
  {list.length===0&&<p className="text-center text-stone-400 py-12">مقاله‌ای با این جستجو پیدا نشد.</p>}
 </section></div>;
}
