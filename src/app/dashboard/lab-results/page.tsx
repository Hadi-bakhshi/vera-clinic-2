import {DashShell, dCard} from "@/components/dash"; import {patient} from "@/data/clinic"; import {FileDown} from "lucide-react";
export const metadata={title:"نتایج آزمایش | ورا"};
export default function Page(){return <DashShell title="نتایج آزمایش‌ها">
 <div className="space-y-4">{patient.labs.map(l=><article key={l.name} className={dCard+" flex flex-wrap justify-between gap-4"}>
  <div><h3 className="font-extrabold">{l.name}</h3><p className="text-sm text-stone-400 mt-1">{l.date}</p><p className="text-stone-600 text-sm leading-7 mt-2 max-w-xl">{l.summary}</p></div>
  <div className="flex flex-col items-start gap-2"><span className="text-xs font-bold bg-emerald-50 text-emerald-700 rounded-full px-3 py-1">{l.status}</span>
  <button className="flex items-center gap-1.5 text-sm font-bold border border-[#DAD5CA] rounded-full px-4 py-2"><FileDown size={15}/>دریافت فایل نتیجه</button></div>
 </article>)}</div>
 <p className="text-xs text-stone-400 mt-4 leading-6">تفسیر نتایج آزمایش فقط توسط پزشک انجام می‌شود؛ خلاصه‌های بالا جنبه اطلاع‌رسانی دارند.</p>
</DashShell>}
