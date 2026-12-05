"use client";
import {useState} from "react"; import {useForm} from "react-hook-form"; import {zodResolver} from "@hookform/resolvers/zod"; import {z} from "zod";
import {DashShell, dCard} from "@/components/dash"; import {patient} from "@/data/clinic"; import {inputCls, labelCls, btnP} from "@/components/site"; import {CheckCircle2, Loader2} from "lucide-react";
const schema=z.object({name:z.string().min(3,"نام کامل را وارد کنید"),email:z.string().email("ایمیل معتبر وارد کنید").or(z.literal("")),dob:z.string().optional(),blood:z.string().optional(),allergy:z.string().optional()});
type F=z.infer<typeof schema>;
export default function Page(){
 const [saved,setSaved]=useState(false); const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<F>({resolver:zodResolver(schema),defaultValues:{name:patient.name,email:patient.email,dob:patient.dob}});
 const save=async()=>{await new Promise(r=>setTimeout(r,700)); setSaved(true);};
 const err=(m?:string)=>m&&<p className="text-red-600 text-xs mt-1">{m}</p>;
 return <DashShell title="پروفایل و اطلاعات شخصی">
 <form onSubmit={handleSubmit(save)} className={dCard+" grid sm:grid-cols-2 gap-4 max-w-3xl"}>
  <div><label className={labelCls}>نام و نام خانوادگی *</label><input {...register("name")} className={inputCls}/>{err(errors.name?.message)}</div>
  <div><label className={labelCls}>شماره موبایل (شماره ورود شما)</label><input value={patient.mobile} disabled className={inputCls+" bg-stone-50 text-stone-400"} dir="ltr"/><p className="text-xs text-stone-400 mt-1">برای تغییر شماره موبایل با پذیرش کلینیک هماهنگ کنید.</p></div>
  <div><label className={labelCls}>پست الکترونیکی</label><input {...register("email")} className={inputCls} dir="ltr"/>{err(errors.email?.message)}</div>
  <div><label className={labelCls}>تاریخ تولد</label><input {...register("dob")} className={inputCls}/></div>
  <div><label className={labelCls}>گروه خونی (اختیاری)</label><select {...register("blood")} className={inputCls}><option value="">انتخاب کنید…</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b=><option key={b}>{b}</option>)}</select></div>
  <div><label className={labelCls}>حساسیت دارویی شناخته‌شده (اختیاری)</label><input {...register("allergy")} className={inputCls} placeholder="در صورت وجود بنویسید"/></div>
  {saved&&<p className="sm:col-span-2 flex items-center gap-2 text-emerald-700 bg-emerald-50 rounded-xl p-3 text-sm font-bold"><CheckCircle2 size={17}/>تغییرات پروفایل شما ذخیره شد.</p>}
  <button disabled={isSubmitting} className={btnP+" sm:col-span-2"}>{isSubmitting?<Loader2 className="animate-spin" size={17}/>:"ذخیره تغییرات"}</button>
 </form>
 <p className="text-xs text-stone-400 leading-6 mt-4 max-w-3xl">اطلاعات این بخش صرفاً برای تکمیل پرونده مراجعه شماست. سوابق پزشکی حساس فقط از مسیرهای امن کلینیک و با دسترسی کنترل‌شده مدیریت می‌شود.</p>
</DashShell>;
}
