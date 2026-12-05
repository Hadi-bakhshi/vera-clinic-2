"use client";
import {useState} from "react";
import {DashShell, dCard} from "@/components/dash"; import {patient, faMoney} from "@/data/clinic";
export default function Page(){
 const [sel,setSel]=useState<any>(null);
 return <DashShell title="صورتحساب‌ها و پرداخت‌ها">
 <div className="space-y-4">{patient.invoices.map(inv=><article key={inv.id} className={dCard+" flex flex-wrap justify-between gap-4"}>
  <div><h3 className="font-extrabold">{inv.service}</h3><p className="text-sm text-stone-400 mt-1">{inv.date} · شماره فاکتور: <span dir="ltr">{inv.id}</span></p>
  <p className="text-sm mt-2">مبلغ کل: <b>{faMoney(inv.amount)}</b> · پرداخت‌شده: {faMoney(inv.paid)}{inv.amount>inv.paid&&<> · مانده: <b className="text-[#B89B70]">{faMoney(inv.amount-inv.paid)}</b></>}</p></div>
  <div className="flex flex-col items-start gap-2"><span className={`text-xs font-bold rounded-full px-3 py-1 ${inv.status==="تسویه شده"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700"}`}>{inv.status}</span>
  <button onClick={()=>setSel(inv)} className="text-sm font-bold border border-[#DAD5CA] rounded-full px-4 py-2">جزئیات فاکتور</button></div>
 </article>)}</div>
 {sel&&<div className="fixed inset-0 z-[80] bg-black/60 grid place-items-center p-4" onClick={()=>setSel(null)}><div className="bg-white rounded-3xl p-6 w-full max-w-md" onClick={e=>e.stopPropagation()}>
  <h3 className="font-extrabold text-lg">جزئیات فاکتور <span dir="ltr">{sel.id}</span></h3>
  {[["خدمت",sel.service],["تاریخ",sel.date],["مبلغ کل",faMoney(sel.amount)],["پرداخت‌شده",faMoney(sel.paid)],["مانده",faMoney(sel.amount-sel.paid)],["وضعیت",sel.status]].map(([k,v])=><p key={k} className="flex justify-between py-2.5 border-b border-[#DAD5CA]/60 text-sm"><span className="text-stone-400">{k}</span><b>{v}</b></p>)}
  <button onClick={()=>setSel(null)} className="w-full bg-[#35483D] text-white font-bold rounded-full py-3 mt-5">بستن</button></div></div>}
</DashShell>;
}
