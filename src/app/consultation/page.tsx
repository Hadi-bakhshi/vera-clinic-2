"use client";
import {useState} from "react"; import {useForm} from "react-hook-form"; import {zodResolver} from "@hookform/resolvers/zod"; import {z} from "zod";
import {CheckCircle2, Loader2, MessageCircleHeart} from "lucide-react";
import {specialties, services, clinic} from "@/data/clinic"; import {PageHero, inputCls, labelCls, btnP} from "@/components/site";
const schema=z.object({name:z.string().min(3,"نام کامل را وارد کنید"),mobile:z.string().regex(/^09\d{9}$/,"شماره موبایل معتبر وارد کنید"),specialty:z.string().min(1,"تخصص را انتخاب کنید"),service:z.string().optional(),contact:z.enum(["call","sms","online"],{message:"روش تماس را انتخاب کنید"}),desc:z.string().optional(),consent:z.literal(true,{message:"برای ثبت درخواست، رضایت با تماس کارشناسان لازم است"})});
type F=z.infer<typeof schema>;
export default function Page(){
 const [ref,setRef]=useState(""); const {register,handleSubmit,watch,formState:{errors,isSubmitting}}=useForm<F>({resolver:zodResolver(schema)});
 const spec=watch("specialty"); const rel=services.filter(s=>s.specialty===spec);
 const submit=async()=>{await new Promise(r=>setTimeout(r,1000)); setRef("REQ-"+Math.floor(100000+Math.random()*900000));};
 const err=(m?:string)=>m&&<p className="text-red-600 text-xs mt-1">{m}</p>;
 if(ref) return <div className="max-w-2xl mx-auto px-4 py-20 text-center"><span className="w-20 h-20 bg-[#35483D] rounded-full grid place-items-center mx-auto"><CheckCircle2 className="text-white" size={38}/></span>
  <h1 className="text-2xl font-extrabold mt-6">درخواست مشاوره شما ثبت شد</h1>
  <p className="text-stone-500 leading-8 mt-3">کارشناسان ورا طبق روش تماس انتخابی‌تان با شما در ارتباط خواهند بود. کد پیگیری درخواست شما:</p>
  <p className="bg-white border border-dashed border-[#B89B70] rounded-2xl py-4 font-black text-xl text-[#35483D] mt-4" dir="ltr">{ref}</p>
  <div className="flex gap-3 justify-center mt-7"><a href="/appointment" className={btnP}>رزرو مستقیم نوبت</a><a href="/dashboard" className="border border-[#35483D] text-[#35483D] font-bold rounded-full px-6 py-3 text-sm">ورود به پورتال بیمار</a></div></div>;
 return <div><PageHero crumb="مشاوره آنلاین" title="درخواست مشاوره آنلاین" desc="اگر نمی‌دانید کدام خدمت برای شما مناسب است، این فرم را تکمیل کنید تا مسیر درست را پیشنهاد کنیم."/>
 <section className="max-w-3xl mx-auto px-4 py-12">
  <div className="bg-white border border-[#DAD5CA] rounded-3xl p-6 md:p-8">
   <p className="flex gap-2 text-sm text-stone-500 leading-7 mb-6 bg-[#F4F0E7] rounded-xl p-4"><MessageCircleHeart className="text-[#35483D] shrink-0"/>این فرم مستقل از رزرو نوبت است و تعهدی برای انجام خدمت ایجاد نمی‌کند.</p>
   <form onSubmit={handleSubmit(submit)} className="grid sm:grid-cols-2 gap-4">
    <div><label className={labelCls}>نام و نام خانوادگی *</label><input {...register("name")} className={inputCls} placeholder="نام کامل"/>{err(errors.name?.message)}</div>
    <div><label className={labelCls}>شماره موبایل *</label><input {...register("mobile")} className={inputCls} dir="ltr" placeholder="09xxxxxxxxx"/>{err(errors.mobile?.message)}</div>
    <div><label className={labelCls}>تخصص موردنظر *</label><select {...register("specialty")} className={inputCls}><option value="">انتخاب کنید…</option>{specialties.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}</select>{err(errors.specialty?.message)}</div>
    <div><label className={labelCls}>خدمت موردنظر (اختیاری)</label><select {...register("service")} className={inputCls}><option value="">هنوز مطمئن نیستم</option>{rel.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}</select></div>
    <div className="sm:col-span-2"><label className={labelCls}>روش تماس ترجیحی *</label><div className="flex gap-2 flex-wrap">{[["call","تماس تلفنی"],["sms","پیامک"],["online","مشاوره آنلاین"]].map(([v,t])=><label key={v} className="border border-[#DAD5CA] rounded-full px-4 py-2 text-sm font-bold cursor-pointer has-checked:bg-[#35483D] has-checked:text-white has-checked:border-[#35483D]"><input type="radio" value={v} {...register("contact")} className="sr-only"/>{t}</label>)}</div>{err(errors.contact?.message)}</div>
    <div className="sm:col-span-2"><label className={labelCls}>توضیحات (اختیاری)</label><textarea {...register("desc")} rows={4} className={inputCls} placeholder="دغدغه یا پرسش خود را کوتاه بنویسید…"/></div>
    <label className="sm:col-span-2 flex gap-2 text-sm text-stone-600 cursor-pointer"><input type="checkbox" {...register("consent")} className="mt-1 accent-[#35483D]"/>با تماس کارشناسان کلینیک ورا برای پیگیری این درخواست موافقم. *</label>{err(errors.consent?.message)}
    <button disabled={isSubmitting} className={btnP+" sm:col-span-2"}>{isSubmitting?<Loader2 className="animate-spin" size={17}/>:"ثبت درخواست مشاوره"}</button>
   </form>
  </div><p className="text-center text-xs text-stone-400 mt-4">ساعات کاری پاسخ‌گویی: {clinic.hours}</p>
 </section></div>;
}
