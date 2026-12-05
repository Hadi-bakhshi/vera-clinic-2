"use client";
import {useState} from "react"; import Link from "next/link";
import {DashShell, dCard} from "@/components/dash"; import {patient} from "@/data/clinic";
export default function Page(){
 const [tab,setTab]=useState("up"); const [msg,setMsg]=useState("");
 const list=patient.appointments.filter(a=>tab==="up"?a.upcoming:!a.upcoming);
 const act=(t:string,ref:string)=>setMsg(`درخواست ${t} برای نوبت ${ref} ثبت شد؛ کارشناسان ورا برای هماهنگی با شما تماس می‌گیرند.`);
 return <DashShell title="نوبت‌های من">
  <div className="flex gap-2 mb-5">{[["up","نوبت‌های پیش رو"],["past","نوبت‌های گذشته"]].map(([k,t])=><button key={k} onClick={()=>setTab(k)} className={`rounded-full px-5 py-2.5 text-sm font-bold border ${tab===k?"bg-[#35483D] text-white":"bg-white border-[#DAD5CA]"}`}>{t}</button>)}<Link href="/appointment" className="bg-[#B89B70] text-[#243329] rounded-full px-5 py-2.5 text-sm font-bold">+ رزرو نوبت جدید</Link></div>
  {msg&&<p className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 text-sm mb-4">{msg}</p>}
  <div className="space-y-4">{list.map(a=><div key={a.ref} className={dCard+" flex flex-wrap justify-between gap-4"}>
   <div><h3 className="font-extrabold">{a.service}</h3><p className="text-sm text-stone-500 mt-1">{a.doctor} · {a.date}، ساعت {a.time}</p><p className="text-xs text-stone-400 mt-1">کد رزرو: <span dir="ltr">{a.ref}</span></p></div>
   <div className="flex flex-col items-start gap-2"><span className={`text-xs font-bold rounded-full px-3 py-1 ${a.upcoming?"bg-emerald-50 text-emerald-700":"bg-stone-100 text-stone-500"}`}>{a.status}</span>
   {a.upcoming&&<span className="flex gap-2"><button onClick={()=>act("جابه‌جایی",a.ref)} className="text-xs font-bold border border-[#DAD5CA] rounded-full px-3 py-1.5">درخواست جابه‌جایی</button><button onClick={()=>act("لغو",a.ref)} className="text-xs font-bold border border-red-200 text-red-600 rounded-full px-3 py-1.5">درخواست لغو</button></span>}</div>
  </div>)}{list.length===0&&<div className={dCard+" text-center text-stone-400 py-10"}>نوبتی در این بخش وجود ندارد.</div>}</div>
 </DashShell>;
}
