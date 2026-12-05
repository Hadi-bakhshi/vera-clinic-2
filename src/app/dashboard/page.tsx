import Link from "next/link"; import {CalendarDays, FileHeart, Pill, FlaskConical, ArrowLeft, Bell, FolderOpen, ReceiptText} from "lucide-react";
import {DashShell, dCard} from "@/components/dash"; import {patient} from "@/data/clinic";
export const metadata={title:"داشبورد بیمار | ورا"};
const next=patient.appointments[0];
export default function Page(){return <DashShell title={`سلام ${patient.name.split(" ")[1]||""} عزیز، خوش آمدید`}>
 <div className="grid md:grid-cols-3 gap-5">
  <div className="md:col-span-2 bg-[#35483D] text-white rounded-3xl p-6">
   <p className="text-[#D6C29D] text-sm font-bold">نوبت بعدی شما</p>
   <h2 className="text-xl font-extrabold mt-2">{next.service}</h2>
   <p className="text-[#DAD5CA] mt-1.5">{next.doctor} · {next.date}، ساعت {next.time}</p>
   <p className="text-xs mt-2">کد رزرو: <span dir="ltr">{next.ref}</span> · وضعیت: {next.status}</p>
   <Link href="/dashboard/appointments" className="inline-block bg-[#B89B70] text-[#243329] font-bold rounded-full px-5 py-2.5 text-sm mt-5">مدیریت نوبت‌ها</Link>
  </div>
  <div className={dCard}><h3 className="font-extrabold flex items-center gap-2 mb-3"><Bell size={17} className="text-[#B89B70]"/>اعلان‌ها</h3>
   {["نتیجه آزمایش ویتامین D شما آماده مشاهده است.","یادآوری: نوبت پاکسازی پوست شما ۳ خرداد ساعت ۱۰:۳۰ است.","برنامه غذایی ماه دوم در بخش اسناد بارگذاری شد."].map(n=><p key={n} className="text-sm text-stone-500 leading-7 border-b border-[#DAD5CA]/60 py-2 last:border-0">{n}</p>)}</div>
 </div>
 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
  {[["/dashboard/appointments",CalendarDays,"نوبت‌های من",patient.appointments.length+" نوبت ثبت‌شده"],["/dashboard/medical-records",FileHeart,"سوابق پزشکی",patient.records.length+" ویزیت"],["/dashboard/prescriptions",Pill,"نسخه‌ها",patient.prescriptions.length+" نسخه"],["/dashboard/lab-results",FlaskConical,"نتایج آزمایش",patient.labs.length+" نتیجه آماده"]].map(([h,I,t,s]:any)=><Link key={h} href={h} className="bg-white border border-[#DAD5CA] rounded-3xl p-5 hover:shadow-md transition"><I className="text-[#35483D] mb-3"/><h3 className="font-extrabold text-sm">{t}</h3><p className="text-xs text-stone-400 mt-1">{s}</p></Link>)}
 </div>
 <div className={dCard+" mt-5"}><h3 className="font-extrabold mb-4">فعالیت‌های اخیر</h3>
  {[["۲۸ اردیبهشت ۱۴۰۵","جلسه پیگیری تغذیه با دکتر سارا محسنی انجام شد"],["۲۰ اردیبهشت ۱۴۰۵","نتایج آزمایش خون و ویتامین D در پورتال قرار گرفت"],["۹ اردیبهشت ۱۴۰۵","ویزیت و آنالیز پوست؛ نسخه جدید صادر شد"]].map(([d,t])=><div key={t} className="flex justify-between gap-3 py-3 border-b border-[#DAD5CA]/60 last:border-0 text-sm"><span className="text-stone-600">{t}</span><span className="text-stone-400 shrink-0">{d}</span></div>)}
  <div className="flex gap-2 mt-5"><Link href="/appointment" className="bg-[#35483D] text-white font-bold rounded-full px-5 py-2.5 text-sm inline-flex items-center gap-1">رزرو نوبت جدید <ArrowLeft size={15}/></Link><Link href="/dashboard/documents" className="border border-[#DAD5CA] font-bold rounded-full px-5 py-2.5 text-sm inline-flex items-center gap-1.5"><FolderOpen size={15}/>اسناد من</Link><Link href="/dashboard/billing" className="border border-[#DAD5CA] font-bold rounded-full px-5 py-2.5 text-sm inline-flex items-center gap-1.5"><ReceiptText size={15}/>صورتحساب‌ها</Link></div>
 </div>
</DashShell>}
