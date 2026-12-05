import Link from "next/link"; import {notFound} from "next/navigation";
import {articles, services} from "@/data/clinic"; import {PageHero} from "@/components/site";
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const a=articles.find(x=>x.slug===slug); return {title:a?`${a.title} | مجله ورا`:"مقاله"};}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const a=articles.find(x=>x.slug===slug); if(!a) notFound();
 const rel=articles.filter(x=>x.slug!==slug).slice(0,3);
 return <div><PageHero crumb={`مقالات / ${a.cat}`} title={a.title} desc={`${a.date} · ${a.read} مطالعه · نویسنده: ${a.author}`}/>
 <article className="max-w-4xl mx-auto px-4 py-12">
  <img src={a.image} alt={a.title} className="rounded-3xl h-[360px] w-full object-cover"/>
  <p className="text-lg text-stone-600 leading-10 mt-8 font-medium">{a.excerpt}</p>
  <div className="bg-white border border-[#DAD5CA] rounded-2xl p-5 mt-8"><h2 className="font-extrabold mb-3">در این مقاله</h2>{a.sections.map(([h],i)=><a key={h} href={`#s${i}`} className="block text-[#35483D] font-bold text-sm py-1.5 hover:underline">{i+1}. {h}</a>)}</div>
  {a.sections.map(([h,p],i)=><section key={h} id={`s${i}`} className="mt-10 scroll-mt-24"><h2 className="text-xl font-extrabold">{h}</h2><p className="text-stone-600 leading-9 mt-3">{p}</p></section>)}
  <div className="bg-[#EFE9DC] border border-[#DAD5CA] rounded-2xl p-5 mt-12 text-sm leading-8 text-stone-600"><b>منابع و بازبینی:</b> این مطلب توسط تیم علمی ورا تهیه و پیش از انتشار بازبینی محتوایی شده است. محتوای این مقاله آموزشی است و جایگزین تشخیص و مشاوره پزشک نیست؛ برای تصمیم درمانی حتماً با پزشک خود مشورت کنید.</div>
  <h2 className="text-xl font-extrabold mt-12 mb-4">خدمات مرتبط</h2>
  <div className="flex flex-wrap gap-3">{services.slice(0,3).map(s=><Link key={s.slug} href={`/services/${s.slug}`} className="bg-white border border-[#DAD5CA] rounded-full px-5 py-2.5 font-bold text-sm text-[#35483D]">{s.title}</Link>)}</div>
  <h2 className="text-xl font-extrabold mt-12 mb-4">مقالات مرتبط</h2>
  <div className="grid sm:grid-cols-3 gap-4">{rel.map(r=><Link key={r.slug} href={`/articles/${r.slug}`} className="bg-white border border-[#DAD5CA] rounded-2xl overflow-hidden"><img src={r.image} alt={r.title} className="h-32 w-full object-cover"/><div className="p-4"><h3 className="font-bold text-sm leading-6">{r.title}</h3></div></Link>)}</div>
 </article></div>;
}
