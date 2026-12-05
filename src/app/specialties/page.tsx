import Link from "next/link"; import {ArrowLeft} from "lucide-react";
import {specialties} from "@/data/clinic"; import {PageHero, cardCls} from "@/components/site";
export const metadata={title:"تخصص‌های کلینیک ورا"};
export default function Page(){return <div><PageHero crumb="تخصص‌ها" title="تخصص‌های کلینیک ورا" desc="شش حوزه تخصصی زیر یک سقف، با پرونده یکپارچه و مسیر درمانی هماهنگ."/>
 <section className="max-w-7xl mx-auto px-4 py-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{specialties.map(s=><Link key={s.slug} href={`/specialties/${s.slug}`} className={cardCls+" group"}>
 <img src={s.image} alt={s.title} className="h-48 w-full object-cover group-hover:scale-[1.03] transition duration-500"/><div className="p-5"><h2 className="font-extrabold text-lg">{s.title}</h2><p className="text-stone-500 text-sm leading-7 mt-1.5">{s.desc}</p><span className="text-[#35483D] font-bold text-sm inline-flex gap-1 items-center mt-3">مشاهده خدمات و پزشکان <ArrowLeft size={15}/></span></div></Link>)}</section></div>}
