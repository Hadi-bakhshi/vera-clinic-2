import Link from "next/link"; import {notFound} from "next/navigation"; import {Clock, ClipboardCheck, Users} from "lucide-react";
import {services, doctors, specTitle, priceLabel} from "@/data/clinic";
import {PageHero, btnP} from "@/components/site";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const s=services.find(x=>x.slug===slug); return {title:s?`${s.title} | کلینیک ورا`:"خدمت"};}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const s=services.find(x=>x.slug===slug); if(!s) notFound();
 const docs=doctors.filter(d=>d.specialty===s.specialty);
 return <div><PageHero crumb={`خدمات / ${specTitle(s.specialty)}`} title={s.title} desc={s.desc}/>
 <section className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-3 gap-8">
  <div className="lg:col-span-2"><img src={s.image} alt={s.title} className="rounded-3xl h-[340px] w-full object-cover"/>
   <div className="grid sm:grid-cols-3 gap-4 mt-6">{[[Clock,"مدت زمان",s.duration],[Users,"مناسب برای",s.audience],[ClipboardCheck,"پیش‌نیاز",s.needConsult]].map(([I,t,v]:any)=><div key={t} className="bg-white border border-[#DAD5CA] rounded-2xl p-4"><I className="text-[#35483D] mb-2" size={20}/><p className="text-xs text-stone-400">{t}</p><p className="font-bold text-sm mt-1 leading-6">{v}</p></div>)}</div>
   <h2 className="text-xl font-extrabold mt-10 mb-3">درباره این خدمت</h2><p className="text-stone-600 leading-9">{s.desc} در کلینیک ورا این خدمت پس از ارزیابی شرایط شما و با رعایت کامل پروتکل‌های ایمنی و بهداشت ارائه می‌شود. اگر درباره مناسب‌بودن این خدمت برای خودتان مطمئن نیستید، جلسه مشاوره بهترین نقطه شروع است.</p>
   <h2 className="text-xl font-extrabold mt-10 mb-3">پرسش‌های پرتکرار</h2><div className="space-y-3">{s.faq.map(f=><details key={f.q} className="bg-white border border-[#DAD5CA] rounded-xl p-4"><summary className="font-bold cursor-pointer">{f.q}</summary><p className="text-stone-500 text-sm leading-7 mt-2">{f.a}</p></details>)}</div>
  </div>
  <aside className="space-y-5"><div className="bg-white border border-[#DAD5CA] rounded-3xl p-6 sticky top-24">
   <p className="text-sm text-stone-400">تعرفه خدمت</p><p className="font-extrabold text-[#35483D] text-lg mt-1">{priceLabel(s)}</p>
   <p className="text-sm text-stone-500 mt-2">تخصص: {specTitle(s.specialty)} · مدت: {s.duration}</p>
   <Link href="/appointment" className={btnP+" w-full mt-5"}>رزرو نوبت این خدمت</Link>
   <Link href="/consultation" className="block text-center text-sm font-bold text-[#35483D] mt-3 underline">اول مشاوره می‌خواهم</Link>
   <h3 className="font-extrabold mt-7 mb-3">پزشکان مرتبط</h3>{docs.map(d=><Link key={d.slug} href={`/doctors/${d.slug}`} className="flex items-center gap-3 py-2 border-b border-[#DAD5CA]/60 last:border-0"><img src={d.image} alt={d.name} className="w-11 h-11 rounded-full object-cover"/><span className="font-bold text-sm">{d.name}</span></Link>)}
  </div></aside>
 </section></div>;
}
