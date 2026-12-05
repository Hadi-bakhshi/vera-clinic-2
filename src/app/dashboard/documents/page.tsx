import {DashShell, dCard} from "@/components/dash"; import {patient} from "@/data/clinic"; import {Eye, FileDown} from "lucide-react";
export const metadata={title:"اسناد پزشکی | ورا"};
export default function Page(){return <DashShell title="اسناد پزشکی من">
 <div className={dCard}><div className="overflow-x-auto"><table className="w-full text-sm min-w-[560px]">
  <thead><tr className="text-stone-400 border-b border-[#DAD5CA]"><th className="text-right py-3 font-bold">نام سند</th><th className="text-right py-3 font-bold">نوع سند</th><th className="text-right py-3 font-bold">تاریخ</th><th className="text-right py-3 font-bold">عملیات</th></tr></thead>
  <tbody>{patient.documents.map(d=><tr key={d.name} className="border-b border-[#DAD5CA]/50 last:border-0"><td className="py-3.5 font-bold">{d.name}</td><td className="py-3.5 text-stone-500">{d.type}</td><td className="py-3.5 text-stone-500">{d.date}</td>
  <td className="py-3.5"><span className="flex gap-2"><button className="flex items-center gap-1 text-xs font-bold border border-[#DAD5CA] rounded-full px-3 py-1.5"><Eye size={13}/>مشاهده</button><button className="flex items-center gap-1 text-xs font-bold border border-[#DAD5CA] rounded-full px-3 py-1.5"><FileDown size={13}/>دریافت</button></span></td></tr>)}</tbody>
 </table></div></div>
</DashShell>}
