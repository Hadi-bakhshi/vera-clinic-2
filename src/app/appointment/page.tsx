"use client";
import {useMemo, useState} from "react"; import Link from "next/link";
import {useForm} from "react-hook-form"; import {zodResolver} from "@hookform/resolvers/zod"; import {z} from "zod";
import {ArrowRight, ArrowLeft, Check, CheckCircle2, Loader2, CreditCard, ShieldCheck, CalendarDays, UserRound, Clock3} from "lucide-react";
import {specialties, services, doctors, specTitle, priceLabel, faMoney, faNum, nextJalaliDays, slots, isBooked, clinic} from "@/data/clinic";
import {PageHero, inputCls, labelCls} from "@/components/site";
const schema=z.object({name:z.string().min(3,"نام کامل بیمار را وارد کنید"),mobile:z.string().regex(/^09\d{9}$/,"شماره موبایل معتبر وارد کنید (09xxxxxxxxx)"),notes:z.string().optional(),consent:z.literal(true,{message:"پذیرش قوانین رزرو برای ادامه لازم است"})});
type PF=z.infer<typeof schema>;
const steps=["تخصص","خدمت","پزشک","تاریخ و ساعت","اطلاعات بیمار","پرداخت"];
export default function Page(){
 const [step,setStep]=useState(0); const [spec,setSpec]=useState(""); const [svc,setSvc]=useState(""); const [doc,setDoc]=useState("");
 const [day,setDay]=useState<any>(null); const [slot,setSlot]=useState(""); const [paying,setPaying]=useState(false); const [payErr,setPayErr]=useState(false); const [done,setDone]=useState<any>(null); const [submitting,setSubmitting]=useState(false);
 const days=useMemo(()=>nextJalaliDays(21),[]);
 const service=services.find(s=>s.slug===svc); const doctor=doctors.find(d=>d.slug===doc);
 const deposit=service?.price?Math.round(service.price*clinic.depositPercent/100):0;
 const {register,handleSubmit,formState:{errors}}=useForm<PF>({resolver:zodResolver(schema)});
 const canNext=[!!spec,!!svc,!!doc,!!(day&&slot),true,true][step];
 const finishBooking=async(data:PF)=>{
   setSubmitting(true); await new Promise(r=>setTimeout(r,900));
   const ref="VRA-"+Math.floor(100000+Math.random()*900000);
   if(!service?.price){ setDone({ref,consult:true,data}); }
   else setStep(5);
   setSubmitting(false); (window as any).__veraPatient=data; (window as any).__veraRef=ref;
 };
 const doPay=async()=>{
   setPaying(true); await new Promise(r=>setTimeout(r,1600));
   const data=(window as any).__veraPatient; const ref=(window as any).__veraRef||("VRA-"+Math.floor(100000+Math.random()*900000));
   setPaying(false); setDone({ref,data,payRef:"PAY-"+Math.floor(10000000+Math.random()*90000000)});
 };
 if(done) return <div className="max-w-3xl mx-auto px-4 py-16">
   <div className="bg-white border border-[#DAD5CA] rounded-3xl p-8 text-center">
    <span className="w-20 h-20 bg-[#35483D] rounded-full grid place-items-center mx-auto"><CheckCircle2 className="text-white" size={38}/></span>
    <h1 className="text-2xl font-extrabold mt-5">{done.consult?"درخواست مشاوره و رزرو شما ثبت شد":"نوبت شما با موفقیت ثبت شد"}</h1>
    <p className="text-stone-500 mt-2">{done.consult?"چون تعرفه این خدمت پس از معاینه مشخص می‌شود، کارشناسان ورا برای هماهنگی مشاوره با شما تماس می‌گیرند.":"جزئیات نوبت در پورتال بیمار شما نیز در دسترس است."}</p>
    <div className="bg-[#F4F0E7] rounded-2xl p-5 mt-6 text-right grid sm:grid-cols-2 gap-3 text-sm leading-7">
      <p>کد رزرو: <b dir="ltr">{done.ref}</b></p><p>وضعیت: <b className="text-[#35483D]">{done.consult?"در انتظار هماهنگی مشاوره":"تأیید شده"}</b></p>
      <p>تخصص: <b>{specTitle(spec)}</b></p><p>خدمت: <b>{service?.title}</b></p>
      <p>پزشک: <b>{doc==="first"?"اولین پزشک در دسترس":doctor?.name}</b></p><p>تاریخ و ساعت: <b>{day?.label} — ساعت {slot}</b></p>
      <p>بیمار: <b>{done.data?.name}</b></p>{done.payRef&&<p>کد پیگیری پرداخت: <b dir="ltr">{done.payRef}</b></p>}
      {service?.price&&<p className="sm:col-span-2 border-t border-[#DAD5CA] pt-3">مبلغ خدمت: {faMoney(service.price)} · بیعانه پرداختی: <b>{faMoney(deposit)}</b> · مانده در کلینیک: {faMoney(service.price-deposit)}</p>}
    </div>
    <div className="flex flex-wrap gap-3 justify-center mt-7"><Link href="/dashboard" className="bg-[#35483D] text-white font-bold rounded-full px-6 py-3 text-sm">مشاهده در پورتال بیمار</Link><Link href="/dashboard/appointments" className="border border-[#35483D] text-[#35483D] font-bold rounded-full px-6 py-3 text-sm">نوبت‌های من</Link><Link href="/" className="text-sm font-bold px-4 py-3 text-stone-500">بازگشت به خانه</Link></div>
   </div></div>;
 return <div><PageHero crumb="رزرو آنلاین" title="رزرو نوبت در کلینیک ورا" desc="در چند گام ساده: تخصص، خدمت و پزشک را انتخاب کنید، از تقویم شمسی ساعت آزاد برگزینید و رزرو را نهایی کنید."/>
 <section className="max-w-5xl mx-auto px-4 py-10">
  <ol className="flex items-center justify-between mb-10 overflow-x-auto no-scrollbar gap-1">
   {steps.map((t,i)=><li key={t} className="flex items-center gap-2 shrink-0"><span className={`w-9 h-9 rounded-full grid place-items-center text-sm font-black border ${i<step?"bg-[#35483D] text-white border-[#35483D]":i===step?"bg-[#B89B70] text-white border-[#B89B70]":"bg-white text-stone-400 border-[#DAD5CA]"}`}>{i<step?<Check size={16}/>:faNum(i+1)}</span><span className={`text-sm font-bold hidden md:block ${i===step?"text-[#292C29]":"text-stone-400"}`}>{t}</span>{i<steps.length-1&&<span className="w-6 md:w-10 h-px bg-[#DAD5CA] mx-1"/>}</li>)}
  </ol>

  {step===0&&<div><h2 className="font-extrabold text-xl mb-5">گام ۱ — تخصص موردنظر را انتخاب کنید</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{specialties.map(s=><button key={s.slug} onClick={()=>setSpec(s.slug)} className={`text-right bg-white border-2 rounded-2xl overflow-hidden ${spec===s.slug?"border-[#35483D] shadow-md":"border-[#DAD5CA]"}`}><img src={s.image} alt={s.title} className="h-32 w-full object-cover"/><span className="p-4 block"><b>{s.title}</b><span className="block text-sm text-stone-500 leading-6 mt-1">{s.desc}</span></span></button>)}</div></div>}

  {step===1&&<div><h2 className="font-extrabold text-xl mb-1">گام ۲ — خدمت {specTitle(spec)} را انتخاب کنید</h2><p className="text-sm text-stone-400 mb-5">تعرفه‌ها شفاف‌اند؛ خدمات وابسته به معاینه، بدون پرداخت آنلاین به مشاوره هدایت می‌شوند.</p>
   <div className="grid sm:grid-cols-2 gap-4">{services.filter(s=>s.specialty===spec).map(s=><button key={s.slug} onClick={()=>setSvc(s.slug)} className={`text-right bg-white border-2 rounded-2xl p-5 flex gap-4 ${svc===s.slug?"border-[#35483D] shadow-md":"border-[#DAD5CA]"}`}><img src={s.image} alt={s.title} className="w-24 h-24 rounded-xl object-cover shrink-0"/><span><b>{s.title}</b><span className="block text-sm text-stone-500 leading-6 mt-1 line-clamp-2">{s.desc}</span><span className="block text-[#35483D] font-bold text-sm mt-2">{priceLabel(s)}</span><span className="block text-xs text-stone-400 mt-1">مدت: {s.duration}</span></span></button>)}</div></div>}

  {step===2&&<div><h2 className="font-extrabold text-xl mb-5">گام ۳ — پزشک خود را انتخاب کنید</h2>
   <button onClick={()=>setDoc("first")} className={`w-full text-right bg-white border-2 rounded-2xl p-5 mb-4 flex items-center gap-4 ${doc==="first"?"border-[#35483D] shadow-md":"border-[#DAD5CA]"}`}><span className="w-14 h-14 rounded-full bg-[#35483D] text-white grid place-items-center"><Clock3/></span><span><b>اولین پزشک در دسترس</b><span className="block text-sm text-stone-500 mt-1">نزدیک‌ترین زمان آزاد در تخصص {specTitle(spec)} برای شما رزرو می‌شود.</span></span></button>
   <div className="grid sm:grid-cols-2 gap-4">{doctors.filter(d=>d.specialty===spec).map(d=><button key={d.slug} onClick={()=>setDoc(d.slug)} className={`text-right bg-white border-2 rounded-2xl p-4 flex gap-4 items-center ${doc===d.slug?"border-[#35483D] shadow-md":"border-[#DAD5CA]"}`}><img src={d.image} alt={d.name} className="w-16 h-16 rounded-xl object-cover"/><span><b>{d.name}</b><span className="block text-sm text-stone-500">{d.focus.join(" · ")}</span><span className="block text-xs text-stone-400 mt-1">{d.days}</span></span></button>)}</div></div>}

  {step===3&&<div><h2 className="font-extrabold text-xl mb-1">گام ۴ — تاریخ و ساعت مراجعه (تقویم شمسی)</h2><p className="text-sm text-stone-400 mb-5 flex items-center gap-1"><CalendarDays size={15}/>ساعت‌های خاکستری رزرو شده‌اند و قابل انتخاب نیستند.</p>
   <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">{days.map(d=><button key={d.key} onClick={()=>{setDay(d); setSlot("");}} className={`shrink-0 rounded-2xl border-2 px-4 py-3 text-center min-w-[92px] ${day?.key===d.key?"bg-[#35483D] text-white border-[#35483D]":"bg-white border-[#DAD5CA]"}`}><span className="block text-xs opacity-80">{d.weekday}</span><b className="block mt-1">{faNum(d.jd)} {["","فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"][d.jm]}</b></button>)}</div>
   {day?<div className="bg-white border border-[#DAD5CA] rounded-3xl p-5"><h3 className="font-extrabold mb-4">ساعت‌های {day.label}</h3><div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">{slots.map(sl=>{const b=isBooked(day.jd,sl); return <button key={sl} disabled={b} onClick={()=>setSlot(sl)} className={`rounded-xl py-3 font-bold text-sm border ${b?"bg-stone-100 text-stone-300 line-through cursor-not-allowed border-stone-100":slot===sl?"bg-[#35483D] text-white border-[#35483D]":"bg-[#F4F0E7] border-[#DAD5CA] hover:border-[#35483D]"}`}>{sl}</button>})}</div>
   {slot&&<p className="mt-4 text-sm bg-[#35483D]/5 border border-[#35483D]/15 rounded-xl p-3 font-bold text-[#35483D]">انتخاب شما: {day.label}، ساعت {slot} — {doc==="first"?"اولین پزشک در دسترس":doctor?.name}</p>}</div>
   :<p className="text-center text-stone-400 bg-white border border-dashed border-[#DAD5CA] rounded-2xl py-10">ابتدا یک روز را از تقویم بالا انتخاب کنید.</p>}</div>}

  {step===4&&<form onSubmit={handleSubmit(finishBooking)}><h2 className="font-extrabold text-xl mb-5">گام ۵ — اطلاعات بیمار</h2>
   <div className="bg-white border border-[#DAD5CA] rounded-3xl p-6 grid sm:grid-cols-2 gap-4">
    <div><label className={labelCls}>نام و نام خانوادگی بیمار *</label><input {...register("name")} className={inputCls} placeholder="نام کامل"/>{errors.name&&<p className="text-red-600 text-xs mt-1">{errors.name.message}</p>}</div>
    <div><label className={labelCls}>شماره موبایل *</label><input {...register("mobile")} className={inputCls} dir="ltr" placeholder="09xxxxxxxxx"/>{errors.mobile&&<p className="text-red-600 text-xs mt-1">{errors.mobile.message}</p>}</div>
    <div className="sm:col-span-2"><label className={labelCls}>توضیحات برای پزشک (اختیاری)</label><textarea {...register("notes")} rows={3} className={inputCls} placeholder="نکته‌ای که پزشک باید بداند…"/></div>
    <label className="sm:col-span-2 flex gap-2 text-sm text-stone-600 cursor-pointer"><input type="checkbox" {...register("consent")} className="mt-1 accent-[#35483D]"/>قوانین رزرو و لغو نوبت کلینیک ورا را می‌پذیرم و صحت اطلاعات واردشده را تأیید می‌کنم. *</label>
    {errors.consent&&<p className="text-red-600 text-xs sm:col-span-2">{errors.consent.message}</p>}
    <div className="sm:col-span-2 bg-[#F4F0E7] rounded-xl p-4 text-sm leading-7">
      <p><b>خلاصه رزرو:</b> {service?.title} · {doc==="first"?"اولین پزشک در دسترس":doctor?.name} · {day?.label} ساعت {slot}</p>
      <p className="text-stone-500">{service?.price?`مبلغ خدمت ${faMoney(service.price)} است؛ در گام بعد بیعانه ${faMoney(deposit)} پرداخت و مابقی (${faMoney(service.price-deposit)}) در کلینیک دریافت می‌شود.`:"این خدمت تعرفه ثابت ندارد؛ پس از ثبت، درخواست مشاوره شما پیگیری می‌شود و هزینه‌ای دریافت نمی‌گردد."}</p>
    </div>
    <button disabled={submitting} className="sm:col-span-2 bg-[#35483D] text-white font-bold rounded-full py-3.5 flex justify-center gap-2 disabled:opacity-60">{submitting?<Loader2 className="animate-spin" size={18}/>:""}{service?.price?"ادامه و پرداخت بیعانه":"ثبت درخواست مشاوره"}</button>
   </div></form>}

  {step===5&&<div><h2 className="font-extrabold text-xl mb-5">گام ۶ — پرداخت بیعانه (شبیه‌سازی‌شده)</h2>
   <div className="grid md:grid-cols-2 gap-5">
    <div className="bg-white border border-[#DAD5CA] rounded-3xl p-6"><h3 className="font-extrabold mb-4">خلاصه سفارش</h3>
     {[["خدمت",service?.title],["پزشک",doc==="first"?"اولین پزشک در دسترس":doctor?.name],["تاریخ",`${day?.label} — ${slot}`],["مبلغ کل خدمت",service?faMoney(service.price!):""],["بیعانه قابل پرداخت",faMoney(deposit)],["مانده در کلینیک",service?faMoney(service.price!-deposit):""]].map(([k,v])=><p key={k} className="flex justify-between py-2.5 border-b border-[#DAD5CA]/60 text-sm last:border-0"><span className="text-stone-400">{k}</span><b>{v}</b></p>)}
     <p className="text-xs text-stone-400 leading-6 mt-3 flex gap-1"><ShieldCheck size={15} className="shrink-0 mt-0.5"/>این پرداخت صرفاً شبیه‌سازی تجربه کاربری است و هیچ تراکنش واقعی انجام نمی‌شود.</p></div>
    <div className="bg-white border border-[#DAD5CA] rounded-3xl p-6"><h3 className="font-extrabold mb-4 flex items-center gap-2"><CreditCard size={19}/>روش پرداخت</h3>
     {["کارت بانکی (درگاه پرداخت)","کیف پول ورا","پرداخت در کلینیک (فقط با هماهنگی)"].map((m,i)=><label key={m} className="flex items-center gap-2 border border-[#DAD5CA] rounded-xl px-4 py-3 mb-2.5 text-sm font-bold cursor-pointer has-checked:border-[#35483D] has-checked:bg-[#35483D]/5"><input type="radio" name="pm" defaultChecked={i===0} className="accent-[#35483D]"/>{m}</label>)}
     {payErr&&<p className="text-red-600 text-sm bg-red-50 rounded-xl p-3 mb-3">پرداخت ناموفق بود. لطفاً دوباره تلاش کنید یا روش پرداخت را تغییر دهید.</p>}
     <button onClick={doPay} disabled={paying} className="w-full bg-[#35483D] text-white font-bold rounded-full py-3.5 flex justify-center gap-2 disabled:opacity-60">{paying?<><Loader2 className="animate-spin" size={18}/>در حال پردازش پرداخت…</>:<>پرداخت {faMoney(deposit)}</>}</button>
     <button onClick={()=>setPayErr(true)} disabled={paying} className="w-full text-sm text-stone-400 mt-3 hover:text-red-600">شبیه‌سازی پرداخت ناموفق</button>
    </div>
   </div></div>}

  {step<4&&<div className="flex justify-between mt-8">
   <button onClick={()=>setStep(Math.max(0,step-1))} disabled={step===0} className="flex items-center gap-1.5 border border-[#DAD5CA] bg-white rounded-full px-5 py-3 text-sm font-bold disabled:opacity-40"><ArrowRight size={16}/>گام قبل</button>
   <button onClick={()=>setStep(step+1)} disabled={!canNext} className="flex items-center gap-1.5 bg-[#35483D] text-white rounded-full px-6 py-3 text-sm font-bold disabled:opacity-40 hover:bg-[#243329]">ادامه<ArrowLeft size={16}/></button>
  </div>}
  {step>0&&step<5&&<button onClick={()=>setStep(step===4?3:step-1)} className="mt-4 text-sm text-stone-400 font-bold flex items-center gap-1"><ArrowRight size={15}/> بازگشت و اصلاح انتخاب‌ها (انتخاب‌های شما حفظ می‌شود)</button>}
 </section></div>;
}
