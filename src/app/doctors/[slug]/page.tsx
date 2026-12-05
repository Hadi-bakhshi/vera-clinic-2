import Link from "next/link"; import {notFound} from "next/navigation";
import {doctors, services, specTitle} from "@/data/clinic";
import {PageHero, btnP} from "@/components/site";
export function generateStaticParams(){return doctors.map(d=>({slug:d.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const d=doctors.find(x=>x.slug===slug); return {title:d?`${d.name} | کلینیک ورا`:"پزشک"};}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const d=doctors.find(x=>x.slug===slug); if(!d) notFound();
 const rel=services.filter(s=>s.specialty===d.specialty);
 return <div><PageHero crumb={`پزشکان / ${specTitle(d.specialty)}`} title={d.name} desc={`${specTitle(d.specialty)} — کلینیک ورا`}/>
 <section className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-3 gap-8">
  <img src={d.image} alt={d.name} className="rounded-3xl h-[440px] w-full object-cover"/>
  <div className="lg:col-span-2"><h2 className="text-xl font-extrabold">معرفی پزشک</h2><p className="text-stone-600 leading-9 mt-3">{d.bio}</p>
   <h3 className="font-extrabold mt-8 mb-3">حوزه‌های تمرکز</h3><div className="flex flex-wrap gap-2">{d.focus.map(f=><span key={f} className="bg-white border border-[#DAD5CA] rounded-full px-4 py-1.5 text-sm font-bold text-[#35483D]">{f}</span>)}</div>
   <div className="bg-white border border-[#DAD5CA] rounded-2xl p-5 mt-8 flex flex-wrap justify-between items-center gap-3"><div><p className="text-sm text-stone-400">روزهای حضور در ورا</p><p className="font-extrabold mt-1">{d.days}</p></div><Link href="/appointment" className={btnP}>رزرو نوبت با {d.name}</Link></div>
   <h3 className="font-extrabold mt-10 mb-4">خدمات مرتبط</h3><div className="grid sm:grid-cols-2 gap-4">{rel.map(s=><Link key={s.slug} href={`/services/${s.slug}`} className="bg-white border border-[#DAD5CA] rounded-2xl overflow-hidden flex hover:shadow-md transition"><img src={s.image} alt={s.title} className="w-28 object-cover"/><span className="p-4 font-bold text-sm leading-6">{s.title}</span></Link>)}</div>
  </div>
 </section></div>;
}
