import type {Metadata} from "next"; import type {ReactNode} from "react"; import "./globals.css";
import {Header,Footer} from "@/components/site";
export const metadata:Metadata={title:{default:"کلینیک ورا | VÉRA Clinic — زیبایی در کنار سلامت",template:"%s | کلینیک ورا"},description:"کلینیک چندتخصصی ورا در زعفرانیه تهران؛ پوست و مو، زیبایی و جوانسازی، لیزر، تغذیه، دندانپزشکی زیبایی و پزشکی عمومی. رزرو آنلاین نوبت و پورتال بیمار."};
export default function RootLayout({children}:{children:ReactNode}){
  return <html lang="fa" dir="rtl"><body className="antialiased min-h-screen flex flex-col"><Header/><main className="flex-1">{children}</main><Footer/></body></html>;
}
