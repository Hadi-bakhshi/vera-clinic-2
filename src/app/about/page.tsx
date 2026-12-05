import Link from "next/link"; import {HeartHandshake, ShieldCheck, MessagesSquare, FileHeart} from "lucide-react";
import {PageHero, SectionHead, btnP} from "@/components/site";
export const metadata={title:"درباره ورا"};
export default function About(){return <div>
 <PageHero crumb="درباره ما" title="درباره کلینیک ورا" desc="کلینیک چندتخصصی ورا در زعفرانیه، شمال تهران؛ با تمرکز ویژه بر پزشکی زیبایی، مراقبت پوست، جوانسازی و تندرستی."/>
 <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
  <img src="https://images.pexels.com/photos/5619462/pexels-photo-5619462.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="فضای درمانی کلینیک ورا" className="rounded-3xl h-[360px] w-full object-cover"/>
  <div><h2 className="text-2xl font-extrabold">داستان و رویکرد ما</h2><p className="text-stone-500 leading-9 mt-4">ورا با این باور شکل گرفت که پزشکی زیبایی، پیش از هر چیز «پزشکی» است: تشخیص درست، انتخاب محافظه‌کارانه و نتیجه طبیعی. به همین دلیل هر مسیر درمانی در ورا با مشاوره و معاینه آغاز می‌شود، با پرونده‌ای یکپارچه ادامه پیدا می‌کند و با پیگیری پس از درمان کامل می‌شود.</p><p className="text-stone-500 leading-9 mt-3">شش تخصص ورا — پوست و مو، زیبایی و جوانسازی، لیزر، تغذیه و تناسب اندام، دندانپزشکی زیبایی و پزشکی عمومی — زیر یک سقف و با یک پرونده واحد در کنار هم کار می‌کنند تا لازم نباشد برای هر خدمت، داستان سلامت‌تان را از اول تعریف کنید.</p></div>
 </section>
 <section className="bg-white border-y border-[#DAD5CA] py-16"><div className="max-w-7xl mx-auto px-4">
  <SectionHead title="ارزش‌هایی که به آن‌ها پایبندیم"/>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{[[HeartHandshake,"نتیجه طبیعی","زیبایی‌ای که خودتان باشید؛ نه نسخه‌ای از دیگران."],[ShieldCheck,"ایمنی پیش از زیبایی","پروتکل‌های استریل و ارزیابی پزشکی پیش از هر خدمت."],[MessagesSquare,"شفافیت کامل","قیمت، مراحل و محدودیت‌ها پیش از شروع، صادقانه گفته می‌شود."],[FileHeart,"پرونده یکپارچه","سوابق، نسخه‌ها و نتایج شما همیشه در پورتال بیمارتان در دسترس است."]].map(([I,t,d]:any)=><div key={t} className="border border-[#DAD5CA] rounded-2xl p-6 bg-[#F4F0E7]"><I className="text-[#35483D] mb-3"/><h3 className="font-extrabold">{t}</h3><p className="text-sm text-stone-500 leading-7 mt-1.5">{d}</p></div>)}</div>
  <div className="text-center mt-10"><Link href="/appointment" className={btnP}>رزرو نوبت در ورا</Link></div>
 </div></section>
</div>}
