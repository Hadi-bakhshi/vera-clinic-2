"use client";
import {useState} from "react"; import {useForm} from "react-hook-form"; import {zodResolver} from "@hookform/resolvers/zod"; import {z} from "zod";
import {MapPin, Phone, Mail, Clock, CheckCircle2, Loader2} from "lucide-react";
import {clinic} from "@/data/clinic"; import {PageHero, inputCls, labelCls, btnP} from "@/components/site";
const schema=z.object({name:z.string().min(3,"نام کامل را وارد کنید"),mobile:z.string().regex(/^09\d{9}$/,"شماره موبایل معتبر وارد کنید (۰۹…)"),subject:z.string().min(3,"موضوع پیام را بنویسید"),message:z.string().min(10,"متن پیام حداقل ۱۰ نویسه باشد")});
type F=z.infer<typeof schema>;
export default function Page(){
 const [done,setDone]=useState(false); const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<F>({resolver:zodResolver(schema)});
 const submit=async()=>{await new Promise(r=>setTimeout(r,900)); setDone(true);};
 const err=(m?:string)=>m&&<p className="text-red-600 text-xs mt-1">{m}</p>;
 return <div><PageHero crumb="تماس با ما" title="تماس با کلینیک ورا" desc="برای پرسش، پیشنهاد یا هماهنگی مراجعه، از فرم زیر یا راه‌های تماس کلینیک استفاده کنید."/>
 <section className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-5 gap-8">
  <div className="lg:col-span-2 space-y-4">
   {[[MapPin,"نشانی کلینیک",clinic.address],[Phone,"تلفن تماس",clinic.phone],[Mail,"پست الکترونیکی",clinic.email],[Clock,"ساعات کاری",clinic.hours]].map(([I,t,v]:any)=><div key={t} className="bg-white border border-[#DAD5CA] rounded-2xl p-5 flex gap-3"><I className="text-[#35483D] shrink-0"/><div><h3 className="font-extrabold text-sm">{t}</h3><p className="text-stone-500 text-sm leading-7 mt-1" dir={t==="پست الکترونیکی"?"ltr":"rtl"}>{v}</p></div></div>)}
   <div className="bg-[#35483D] text-white rounded-2xl p-6"><h3 className="font-extrabold">موقعیت کلینیک</h3><p className="text-sm text-[#DAD5CA] leading-7 mt-2">تهران، زعفرانیه — شمال تهران. نقشه تعاملی و نشانی دقیق در نسخه نهایی تنظیمات کلینیک فعال می‌شود.</p><div className="mt-4 h-44 rounded-xl bg-white/10 border border-white/15 grid place-items-center text-[#D6C29D] font-bold"><MapPin className="mb-1"/>زعفرانیه · تهران</div></div>
  </div>
  <div className="lg:col-span-3 bg-white border border-[#DAD5CA] rounded-3xl p-6 md:p-8">
   {done?<div className="text-center py-14"><CheckCircle2 className="mx-auto text-[#35483D]" size={52}/><h2 className="text-xl font-extrabold mt-4">پیام شما ثبت شد</h2><p className="text-stone-500 mt-2">کارشناسان ورا در ساعات کاری با شما تماس می‌گیرند. از همراهی شما سپاسگزاریم.</p></div>
   :<form onSubmit={handleSubmit(submit)} className="grid sm:grid-cols-2 gap-4">
    <div><label className={labelCls}>نام و نام خانوادگی *</label><input {...register("name")} className={inputCls} placeholder="نام کامل شما"/>{err(errors.name?.message)}</div>
    <div><label className={labelCls}>شماره موبایل *</label><input {...register("mobile")} className={inputCls} dir="ltr" placeholder="09xxxxxxxxx"/>{err(errors.mobile?.message)}</div>
    <div className="sm:col-span-2"><label className={labelCls}>موضوع *</label><input {...register("subject")} className={inputCls} placeholder="موضوع پیام"/>{err(errors.subject?.message)}</div>
    <div className="sm:col-span-2"><label className={labelCls}>متن پیام *</label><textarea {...register("message")} rows={5} className={inputCls} placeholder="پیام خود را بنویسید…"/>{err(errors.message?.message)}</div>
    <button disabled={isSubmitting} className={btnP+" sm:col-span-2"}>{isSubmitting?<Loader2 className="animate-spin" size={17}/>:"ارسال پیام"}</button>
   </form>}
  </div>
 </section></div>;
}
