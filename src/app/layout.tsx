import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";

import "./globals.css";
import LoginModal from "@/components/auth/LoginModal";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${jakarta.className} bg-slate-50 text-slate-800 antialiased min-h-screen flex flex-col`}>
        
         <AuthProvider>
          <Suspense fallback={<div className="fixed w-full z-50 top-0 h-20 bg-white/90 border-b border-slate-200/70 shadow-sm" />}>
            <Navbar />
          </Suspense>
          <main className="flex-grow pt-24 pb-12">{children}</main>
          <LoginModal />
        </AuthProvider>
        
      </body>
    </html>
  );
}