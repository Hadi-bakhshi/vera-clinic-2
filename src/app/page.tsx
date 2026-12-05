import Link from "next/link"; import {ArrowLeft, ShieldCheck, HeartPulse, CalendarCheck, Star, MapPin, Phone, Sparkles, Check} from "lucide-react";
import {specialties, services, doctors, articles, priceLabel, specTitle, clinic} from "@/data/clinic";
import {SectionHead, btnP, btnO, cardCls} from "@/components/site";
export const metadata={title:"کلینیک ورا | VÉRA Clinic — زیبایی در کنار سلامت، با اطمینان از انتخاب"};
const HERO="https://images.pexels.com/photos/10521230/pexels-photo-10521230.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600";
export default function Home(){
 return <div>
  <section className="relative overflow-hidden">
    <img src={HERO} alt="فضای داخلی لوکس کلینیک ورا" className="absolute inset-0 w-full h-full object-cover"/>
    <div className="absolute inset-0 bg-gradient-to-l from-[#243329]/90 via-[#35483D]/70 to-transparent"/>
    <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-36 text-white max-w-2xl me-auto ms-0">
      <p className="text-[#D6C29D] font-bold tracking-widest text-sm mb-4" dir="ltr">VÉRA CLINIC · کلینیک ورا</p>
      <h1 className="text-4xl md:text-[54px] font-black leading-[1.35]">زیبایی در کنار سلامت،<br/>با اطمینان از انتخاب</h1>
      <p className="mt-5 text-[#EDE8DB] leading-9 text-[17px]">کلینیک چندتخصصی ورا در زعفرانیه تهران؛ تجربه‌ای آرام، علمی و شخصی‌سازی‌شده در پوست و مو، زیبایی و جوانسازی، لیزر، تغذیه، دندانپزشکی زیبایی و پزشکی عمومی.</p>
      <div className="flex flex-wrap gap-3 mt-8"><Link href="/appointment" className="bg-[#B89B70] text-[#243329] font-bold rounded-full px-7 py-3.5 hover:bg-[#D6C29D] transition inline-flex gap-2 items-center"><CalendarCheck size={18}/>رزرو نوبت</Link><Link href="/services" className="border border-white/60 rounded-full px-7 py-3.5 font-bold hover:bg-white hover:text-[#35483D] transition">مشاهده خدمات</Link></div>
      <div className="flex flex-wrap gap-5 mt-10 text-sm text-[#EDE8DB]">{[[ShieldCheck,"پروتکل‌های ایمنی و استریل"],[HeartPulse,"پرونده یکپارچه بیمار"],[Star,"تیم چندتخصصی هماهنگ"]].map(([I,t]:any)=><span key={t} className="flex items-center gap-1.5"><I size={16} className="text-[#D6C29D]"/>{t}</span>)}</div>
    </div>
  </section>

  <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
    <div><p className="text-[#B89B70] font-bold text-sm mb-2">فلسفه ورا</p><h2 className="text-3xl font-extrabold leading-snug">درمانی که از شنیدن شروع می‌شود</h2>
    <p className="mt-4 text-stone-500 leading-9">در ورا هیچ خدمتی بدون گفت‌وگو، معاینه و شناخت شرایط منحصربه‌فرد شما آغاز نمی‌شود. ما به نتیجه طبیعی، تصمیم آگاهانه و همراهی در تمام مسیر درمان باور داریم؛ از اولین مشاوره تا پیگیری‌های بعد از درمان، پرونده شما یکپارچه و در دسترس خودتان است.</p>
    <ul className="mt-5 space-y-2.5 text-[15px]">{["مشاوره شفاف پیش از هر خدمت، بدون تعهد به انجام درمان","قیمت‌گذاری روشن؛ جایی که تعرفه مشخص نیست، پس از معاینه اعلام می‌شود","پیگیری پس از درمان و دسترسی آنلاین به سوابق در پورتال بیمار"].map(t=><li key={t} className="flex gap-2"><Check className="text-[#35483D] shrink-0 mt-1" size={17}/>{t}</li>)}</ul>
    <Link href="/about" className={btnO+" mt-7"}>درباره ورا بیشتر بدانید</Link></div>
    <img src="https://images.pexels.com/photos/5619462/pexels-photo-5619462.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="اتاق معاینه کلینیک ورا" className="rounded-3xl h-[380px] w-full object-cover"/>
  </section>

  <section className="bg-white border-y border-[#DAD5CA] py-16"><div className="max-w-7xl mx-auto px-4">
    <SectionHead kicker="تخصص‌های ورا" title="شش تخصص، یک پرونده، یک تجربه یکپارچه"/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{specialties.map(s=><Link key={s.slug} href={`/specialties/${s.slug}`} className={cardCls+" group"}>
      <img src={s.image} alt={s.title} className="h-44 w-full object-cover group-hover:scale-[1.03] transition duration-500"/>
      <div className="p-5"><h3 className="font-extrabold text-lg">{s.title}</h3><p className="text-stone-500 text-sm leading-7 mt-1.5">{s.desc}</p><span className="text-[#35483D] font-bold text-sm inline-flex items-center gap-1 mt-3">مشاهده تخصص <ArrowLeft size={15}/></span></div></Link>)}</div>
  </div></section>

  <section className="max-w-7xl mx-auto px-4 py-16">
    <SectionHead kicker="خدمات منتخب" title="خدمات پرمراجعه ورا" desc="تعرفه‌ها شفاف‌اند؛ هرجا قیمت به معاینه وابسته باشد، همان‌جا صادقانه نوشته‌ایم."/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{services.slice(0,4).map(s=><div key={s.slug} className={cardCls}>
      <img src={s.image} alt={s.title} className="h-40 w-full object-cover"/>
      <div className="p-5"><span className="text-xs bg-[#F4F0E7] text-[#35483D] font-bold rounded-full px-2.5 py-1">{specTitle(s.specialty)}</span>
      <h3 className="font-extrabold mt-2.5">{s.title}</h3><p className="text-stone-500 text-sm leading-7 mt-1 line-clamp-2">{s.desc}</p>
      <p className="text-[#35483D] font-bold text-sm mt-3">{priceLabel(s)}</p>
      <div className="flex gap-2 mt-4"><Link href={`/services/${s.slug}`} className="text-sm font-bold text-[#35483D] border border-[#DAD5CA] rounded-full px-4 py-2 hover:bg-[#F4F0E7]">جزئیات خدمت</Link><Link href="/appointment" className="text-sm font-bold bg-[#35483D] text-white rounded-full px-4 py-2">رزرو</Link></div></div></div>)}</div>
    <div className="text-center mt-8"><Link href="/services" className={btnO}>همه خدمات ورا</Link></div>
  </section>

  <section className="bg-[#35483D] py-16 text-white"><div className="max-w-7xl mx-auto px-4">
    <SectionHead kicker="تیم پزشکی" title="پزشکان ورا"/>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">{doctors.slice(0,4).map(d=><div key={d.slug} className="bg-white/5 border border-white/15 rounded-2xl overflow-hidden">
      <img src={d.image} alt={d.name} className="h-56 w-full object-cover"/><div className="p-4"><h3 className="font-extrabold">{d.name}</h3><p className="text-[#D6C29D] text-sm">{specTitle(d.specialty)}</p>
      <div className="flex gap-2 mt-3"><Link href={`/doctors/${d.slug}`} className="text-xs font-bold border border-white/40 rounded-full px-3 py-1.5">پروفایل پزشک</Link><Link href="/appointment" className="text-xs font-bold bg-[#B89B70] text-[#243329] rounded-full px-3 py-1.5">رزرو نوبت</Link></div></div></div>)}</div>
    <div className="text-center mt-8"><Link href="/doctors" className="border border-white/50 rounded-full px-6 py-3 text-sm font-bold inline-block hover:bg-white hover:text-[#35483D] transition">مشاهده همه پزشکان</Link></div>
  </div></section>

  <section className="max-w-7xl mx-auto px-4 py-16">
    <SectionHead kicker="تجربه ورا" title="فضایی برای آرامش و اطمینان"/>
    <div className="grid md:grid-cols-3 gap-5">
      <img src="https://images.pexels.com/photos/10521230/pexels-photo-10521230.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="اتاق درمان زیبایی ورا" className="rounded-3xl h-72 w-full object-cover md:col-span-2"/>
      <img src="https://images.pexels.com/photos/7446659/pexels-photo-7446659.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="خدمات مراقبت پوست در ورا" className="rounded-3xl h-72 w-full object-cover"/>
    </div>
    <div className="flex flex-wrap gap-3 mt-6 justify-center"><Link href="/gallery" className={btnO}>گالری محیط کلینیک</Link><Link href="/gallery" className={btnO}>گالری خدمات و درمان</Link></div>
  </section>

  <section className="bg-white border-y border-[#DAD5CA] py-16"><div className="max-w-7xl mx-auto px-4">
    <SectionHead kicker="مجله سلامت ورا" title="تازه‌ترین مقالات"/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{articles.slice(0,3).map(a=><Link key={a.slug} href={`/articles/${a.slug}`} className={cardCls}>
      <img src={a.image} alt={a.title} className="h-44 w-full object-cover"/><div className="p-5"><span className="text-xs text-[#B89B70] font-bold">{a.cat} · {a.date}</span>
      <h3 className="font-extrabold leading-7 mt-2">{a.title}</h3><p className="text-stone-500 text-sm leading-7 mt-1.5 line-clamp-2">{a.excerpt}</p></div></Link>)}</div>
  </div></section>

  <section className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-5 gap-6">
    <div className="lg:col-span-3 bg-[#35483D] text-white rounded-3xl p-8 md:p-10">
      <Sparkles className="text-[#D6C29D] mb-4"/><h2 className="text-2xl md:text-3xl font-extrabold leading-snug">مطمئن نیستید از کجا شروع کنید؟</h2>
      <p className="text-[#DAD5CA] leading-8 mt-3">درخواست مشاوره آنلاین ثبت کنید؛ بر اساس تخصص و خدمت موردنظرتان، مسیر مناسب را پیشنهاد می‌کنیم و برای ادامه همراهتان هستیم.</p>
      <div className="flex flex-wrap gap-3 mt-6"><Link href="/consultation" className="bg-[#B89B70] text-[#243329] font-bold rounded-full px-6 py-3">درخواست مشاوره آنلاین</Link><Link href="/appointment" className="border border-white/50 font-bold rounded-full px-6 py-3">رزرو مستقیم نوبت</Link></div>
    </div>
    <div className="lg:col-span-2 bg-white border border-[#DAD5CA] rounded-3xl p-8">
      <h3 className="font-extrabold text-lg mb-4">تماس و مراجعه</h3>
      <p className="flex gap-2 text-sm leading-7 text-stone-600"><MapPin className="text-[#35483D] shrink-0 mt-1" size={17}/>{clinic.address}</p>
      <p className="flex gap-2 items-center text-sm mt-3 text-stone-600"><Phone className="text-[#35483D]" size={17}/><span dir="ltr">{clinic.phone}</span></p>
      <p className="text-sm mt-3 text-stone-600">ساعات کاری: {clinic.hours}</p>
      <Link href="/contact" className={btnP+" mt-6 w-full"}>صفحه تماس با ما</Link>
    </div>
  </section>
 </div>;
}
