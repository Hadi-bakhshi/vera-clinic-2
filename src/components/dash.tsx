"use client";
import Link from "next/link"; import {usePathname, useRouter} from "next/navigation";
import {LayoutDashboard, CalendarDays, FileHeart, Pill, FlaskConical, FolderOpen, ReceiptText, UserRound, LogOut, Home} from "lucide-react";
import {patient} from "@/data/clinic";
const items=[["/dashboard","داشبورد",LayoutDashboard],["/dashboard/appointments","نوبت‌های من",CalendarDays],["/dashboard/medical-records","سوابق پزشکی",FileHeart],["/dashboard/prescriptions","نسخه‌ها",Pill],["/dashboard/lab-results","نتایج آزمایش",FlaskConical],["/dashboard/documents","اسناد پزشکی",FolderOpen],["/dashboard/billing","صورتحساب‌ها",ReceiptText],["/dashboard/profile","پروفایل من",UserRound]];
export function DashShell({children,title}:{children:React.ReactNode;title:string}){
 const p=usePathname(); const r=useRouter();
 const out=()=>{localStorage.removeItem("vera_session"); r.push("/auth/login");};
 return <div className="bg-[#F4F0E7] min-h-screen">
  <div className="max-w-7xl mx-auto px-4 py-6 grid lg:grid-cols-[260px_1fr] gap-6 items-start">
   <aside className="bg-[#35483D] text-white rounded-3xl p-5 lg:sticky lg:top-6">
    <b dir="ltr" className="text-lg">VÉRA Patient Portal</b>
    <div className="flex items-center gap-3 mt-5 bg-white/10 rounded-2xl p-3"><span className="w-11 h-11 rounded-full bg-[#B89B70] grid place-items-center font-black text-[#243329]">س</span><div><p className="font-extrabold text-sm">{patient.name}</p><p className="text-xs text-[#DAD5CA]" dir="ltr">{patient.mobile}</p></div></div>
    <div className="mt-4"><div className="flex justify-between text-xs mb-1.5"><span>تکمیل پروفایل</span><b>۸۰٪</b></div><div className="h-2 bg-white/15 rounded-full overflow-hidden"><div className="h-full bg-[#B89B70] rounded-full" style={{width:"80%"}}/></div></div>
    <nav className="mt-5 flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">{items.map(([h,t,I]:any)=><Link key={h} href={h} className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-bold whitespace-nowrap ${p===h?"bg-[#B89B70] text-[#243329]":"hover:bg-white/10"}`}><I size={17}/>{t}</Link>)}</nav>
    <div className="hidden lg:flex flex-col gap-1 mt-4 pt-4 border-t border-white/15">
      <Link href="/" className="flex items-center gap-2.5 px-3.5 py-2 text-sm hover:bg-white/10 rounded-xl"><Home size={16}/>بازگشت به سایت</Link>
      <button onClick={out} className="flex items-center gap-2.5 px-3.5 py-2 text-sm hover:bg-white/10 rounded-xl text-right"><LogOut size={16}/>خروج از حساب</button>
    </div>
   </aside>
   <main><h1 className="text-2xl font-extrabold mb-5">{title}</h1>{children}</main>
  </div></div>;
}
export const dCard="bg-white border border-[#DAD5CA] rounded-3xl p-6";
export function Empty({t}:{t:string}){return <div className={dCard+" text-center text-stone-400 py-12"}>{t}</div>}
