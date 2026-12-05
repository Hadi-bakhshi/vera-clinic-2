import {DashShell, dCard} from "@/components/dash"; import {patient} from "@/data/clinic";
export const metadata={title:"سوابق پزشکی | ورا"};
export default function Page(){return <DashShell title="سوابق پزشکی و سوابق ویزیت">
 <div className="space-y-4">{patient.records.map(r=><article key={r.title} className={dCard}>
  <div className="flex flex-wrap justify-between gap-2"><h3 className="font-extrabold">{r.title}</h3><span className="text-sm text-stone-400">{r.date}</span></div>
  <p className="text-sm text-[#B89B70] font-bold mt-1">{r.doctor}</p>
  <p className="text-stone-600 leading-8 mt-3 text-[15px]">{r.note}</p>
  <p className="text-xs text-stone-400 mt-3 border-t border-[#DAD5CA]/60 pt-3">خلاصه ویزیت — یادداشت‌های کامل بالینی نزد تیم درمان نگهداری می‌شود.</p>
 </article>)}</div>
</DashShell>}
