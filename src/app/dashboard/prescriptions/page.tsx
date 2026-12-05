"use client";
import {DashShell, dCard} from "@/components/dash"; import {patient} from "@/data/clinic"; import {Printer} from "lucide-react";
export default function Page(){return <DashShell title="نسخه‌های من">
 <div className="space-y-4">{patient.prescriptions.map((p,i)=><article key={i} className={dCard}>
  <div className="flex flex-wrap justify-between items-start gap-2"><div><h3 className="font-extrabold">{p.doctor}</h3><p className="text-sm text-stone-400 mt-0.5">{p.date}</p></div>
  <button onClick={()=>window.print()} className="flex items-center gap-1.5 text-sm font-bold border border-[#DAD5CA] rounded-full px-4 py-2 hover:bg-[#F4F0E7]"><Printer size={15}/>چاپ / دریافت نسخه</button></div>
  <ul className="mt-4 space-y-2">{p.items.map(it=><li key={it} className="bg-[#F4F0E7] rounded-xl px-4 py-3 text-sm leading-7">{it}</li>)}</ul>
 </article>)}</div>
 <p className="text-xs text-stone-400 mt-4">مصرف هر دارو یا محصولی را دقیقاً طبق دستور پزشک انجام دهید و در صورت بروز علائم غیرعادی با کلینیک تماس بگیرید.</p>
</DashShell>}
