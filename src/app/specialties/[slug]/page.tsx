import Link from "next/link"; import {notFound} from "next/navigation";
import {specialties, services, doctors, articles, specTitle, priceLabel} from "@/data/clinic";
import {PageHero, SectionHead, btnP, cardCls} from "@/components/site";
export function generateStaticParams(){return specialties.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params; const s=specialties.find(x=>x.slug===slug); return {title:s?`${s.title} در کلینیک ورا`:"تخصص"};}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const s=specialties.find(x=>x.slug===slug); if(!s) notFound();
 const rel=services.filter(x=>x.specialty===slug), docs=doctors.filter(d=>d.specialty===slug);
 return <div><PageHero crumb={`تخصص‌ها / ${s.title}`} title={s.title} desc={s.desc}/>
 <section className="max-w-7xl mx-auto px-4 py-14"><img src={s.image} alt={s.title} className="rounded-3xl h-[340px] w-full object-cover"/>
 <p className="text-stone-600 leading-9 mt-8 max-w-3xl">{s.long}</p>
 <h2 className="text-2xl font-extrabold mt-12 mb-5">خدمات این تخصص</h2>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{rel.map(v=><div key={v.slug} className={cardCls}><img src={v.image} alt={v.title} className="h-40 w-full object-cover"/><div className="p-5"><h3 className="font-extrabold">{v.title}</h3><p className="text-stone-500 text-sm leading-7 mt-1 line-clamp-2">{v.desc}</p><p className="text-[#35483D] font-bold text-sm mt-2">{priceLabel(v)}</p><div className="flex gap-2 mt-3"><Link href={`/services/${v.slug}`} className="text-sm font-bold border border-[#DAD5CA] rounded-full px-4 py-2">جزئیات</Link><Link href="/appointment" className="text-sm font-bold bg-[#35483D] text-white rounded-full px-4 py-2">رزرو</Link></div></div></div>)}</div>
 <h2 className="text-2xl font-extrabold mt-12 mb-5">پزشکان این تخصص</h2>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{docs.map(d=><Link key={d.slug} href={`/doctors/${d.slug}`} className="bg-white border border-[#DAD5CA] rounded-2xl p-4 flex gap-4 items-center hover:shadow-md transition"><img src={d.image} alt={d.name} className="w-20 h-20 rounded-xl object-cover"/><div><h3 className="font-extrabold">{d.name}</h3><p className="text-sm text-stone-500">{d.focus.join(" · ")}</p><p className="text-xs text-stone-400 mt-1">{d.days}</p></div></Link>)}</div>
 <h2 className="text-2xl font-extrabold mt-12 mb-5">پرسش‌های پرتکرار</h2>
 <div className="space-y-3 max-w-3xl">{[["آیا پیش از شروع درمان مشاوره انجام می‌شود؟","بله؛ در ورا هر مسیر درمانی با مشاوره و ارزیابی آغاز می‌شود تا روش مناسب و ایمن برای شما انتخاب شود."],["هزینه خدمات چطور مشخص می‌شود؟","خدماتی که تعرفه ثابت دارند در همین سایت درج شده‌اند؛ سایر خدمات پس از مشاوره و معاینه قیمت‌گذاری می‌شوند."],["چطور نوبت بگیرم؟","از دکمه رزرو نوبت، تخصص و خدمت را انتخاب کنید و تاریخ و ساعت آزاد را برگزینید."]].map(([q,a])=><details key={q} className="bg-white border border-[#DAD5CA] rounded-xl p-4"><summary className="font-bold cursor-pointer">{q}</summary><p className="text-stone-500 text-sm leading-7 mt-2">{a}</p></details>)}</div>
 <h2 className="text-2xl font-extrabold mt-12 mb-5">مقالات مرتبط</h2>
 <div className="grid sm:grid-cols-3 gap-5">{articles.slice(0,3).map(a=><Link key={a.slug} href={`/articles/${a.slug}`} className={cardCls}><img src={a.image} alt={a.title} className="h-36 w-full object-cover"/><div className="p-4"><h3 className="font-bold leading-7">{a.title}</h3><p className="text-xs text-stone-400 mt-1">{a.cat} · {a.read} مطالعه</p></div></Link>)}</div>
 <div className="bg-[#35483D] text-white rounded-3xl p-8 mt-12 flex flex-wrap items-center justify-between gap-4"><div><h3 className="font-extrabold text-xl">برای {s.title} نوبت بگیرید</h3><p className="text-[#DAD5CA] text-sm mt-1">رزرو آنلاین در کمتر از دو دقیقه، با انتخاب پزشک و ساعت دلخواه.</p></div><Link href="/appointment" className="bg-[#B89B70] text-[#243329] font-bold rounded-full px-6 py-3">رزرو نوبت</Link></div>
 </section></div>;
}
