import {AuthForm} from "@/components/auth";
export const metadata={title:"ثبت‌نام بیمار | کلینیک ورا"};
export default function Page(){return <div className="min-h-[80vh] grid place-items-center px-4 py-14 bg-[#F4F0E7]"><div className="w-full max-w-md"><p className="text-center mb-6"><b className="text-2xl text-[#35483D]" dir="ltr">VÉRA Clinic</b><span className="block text-stone-500 text-sm mt-1">پورتال بیمار کلینیک ورا</span></p><AuthForm mode="register"/></div></div>}
