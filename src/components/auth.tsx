"use client";
import {useEffect, useState} from "react"; import {useRouter} from "next/navigation";
import {useForm} from "react-hook-form"; import {zodResolver} from "@hookform/resolvers/zod"; import {z} from "zod";
import {Loader2, ShieldCheck, Smartphone} from "lucide-react";
import {inputCls, labelCls, btnP} from "@/components/site";
const schema=z.object({name:z.string().optional(),mobile:z.string().regex(/^09\d{9}$/,"شماره موبایل معتبر وارد کنید (09xxxxxxxxx)")});
export function AuthForm({mode}:{mode:"login"|"register"}){
 const router=useRouter(); const [sent,setSent]=useState(""); const [code,setCode]=useState(""); const [sec,setSec]=useState(0); const [err,setErr]=useState("");
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm({resolver:zodResolver(schema)});
 useEffect(()=>{ if(sec<=0) return; const t=setTimeout(()=>setSec(sec-1),1000); return ()=>clearTimeout(t); },[sec]);
 const send=async(d:any)=>{ await new Promise(r=>setTimeout(r,700)); localStorage.setItem("vera_mobile",d.mobile); if(d.name) localStorage.setItem("vera_name",d.name); setSent(d.mobile); setSec(60); };
 const verify=async()=>{ setErr(""); await new Promise(r=>setTimeout(r,600));
   if(code.length!==5||code!=="12345"){ setErr("کد واردشده صحیح نیست. کد نمایشی این نسخه «۱۲۳۴۵» است؛ آن را وارد کنید."); return; }
   localStorage.setItem("vera_session","active"); router.push("/dashboard"); };
 if(sent) return <div className="w-full max-w-md bg-white border border-[#DAD5CA] rounded-3xl p-7">
   <span className="w-14 h-14 bg-[#35483D] rounded-full grid place-items-center"><ShieldCheck className="text-white"/></span>
   <h1 className="text-xl font-extrabold mt-4">کد تأیید را وارد کنید</h1>
   <p className="text-sm text-stone-500 leading-7 mt-2">کد تأیید برای شماره <b dir="ltr">{sent}</b> در محیط نمایشی سامانه با کد <b>۱۲۳۴۵</b> شبیه‌سازی شده است و پیامک واقعی ارسال نمی‌شود.</p>
   <label className={labelCls+" mt-5"}>کد ۵ رقمی تأیید</label>
   <input value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,5))} dir="ltr" inputMode="numeric" placeholder="12345" className={inputCls+" text-center text-xl tracking-[.4em] font-bold"}/>
   {err&&<p className="text-red-600 text-sm bg-red-50 rounded-xl p-3 mt-3">{err}</p>}
   <button onClick={verify} className={btnP+" w-full mt-4"}>تأیید و ورود به پورتال بیمار</button>
   <div className="flex justify-between mt-4 text-sm"><button onClick={()=>{setSent("");setCode("");}} className="text-stone-400 font-bold">تغییر شماره موبایل</button>
   {sec>0?<span className="text-stone-400">ارسال مجدد کد تا {sec} ثانیه دیگر</span>:<button onClick={()=>setSec(60)} className="text-[#35483D] font-bold">ارسال مجدد کد تأیید</button>}</div></div>;
 return <form onSubmit={handleSubmit(send)} className="w-full max-w-md bg-white border border-[#DAD5CA] rounded-3xl p-7">
  <span className="w-14 h-14 bg-[#35483D] rounded-full grid place-items-center"><Smartphone className="text-white"/></span>
  <h1 className="text-xl font-extrabold mt-4">{mode==="register"?"ثبت‌نام در پورتال بیمار ورا":"ورود به پورتال بیمار"}</h1>
  <p className="text-sm text-stone-500 leading-7 mt-2">{mode==="register"?"با شماره موبایل خود حساب بسازید تا به نوبت‌ها، نسخه‌ها و سوابق‌تان دسترسی داشته باشید.":"شماره موبایل خود را وارد کنید تا کد تأیید برایتان (به‌صورت شبیه‌سازی‌شده) صادر شود."}</p>
  {mode==="register"&&<div className="mt-4"><label className={labelCls}>نام و نام خانوادگی</label><input {...register("name")} className={inputCls} placeholder="نام کامل"/></div>}
  <div className="mt-4"><label className={labelCls}>شماره موبایل *</label><input {...register("mobile")} className={inputCls} dir="ltr" placeholder="09xxxxxxxxx"/>{(errors as any).mobile&&<p className="text-red-600 text-xs mt-1">{(errors as any).mobile.message}</p>}</div>
  <button disabled={isSubmitting} className={btnP+" w-full mt-5"}>{isSubmitting?<Loader2 className="animate-spin" size={17}/>:"دریافت کد تأیید"}</button>
  <p className="text-center text-sm mt-4 text-stone-500">{mode==="register"?<>حساب دارید؟ <a href="/auth/login" className="text-[#35483D] font-bold">وارد شوید</a></>:<>حساب ندارید؟ <a href="/auth/register" className="text-[#35483D] font-bold">ثبت‌نام کنید</a></>}</p>
 </form>;
}
