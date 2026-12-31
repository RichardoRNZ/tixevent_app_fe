"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { User, LogOut, Settings, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
export default function Navbar() {
    const { ready, loginSession, openModal, handleModalType, logout } = useAuth();
    const pathname = usePathname();
    const router = useRouter();

    const isGuest = ready && !loginSession;
    const isUser = loginSession?.role === "user";
    const isAdmin = loginSession?.role === "admin";

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!menuOpen) return;

        const handlePointerDown = (e: PointerEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
        };
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    const handleLogout = async () => {
        setMenuOpen(false);
        await logout();
        router.push("/");
    }
    const linkClass = (href: string) =>
        `font-medium transition-colors ${pathname === href ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
        }`;

    const handleAuthButtonClick = (type: string) => {
        handleModalType(type);
        openModal();
    }
 
    return (
        <nav className="fixed w-full z-50 top-0 bg-white/90 backdrop-blur-md border-b border-slate-200/70 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30">
                            T
                        </div>
                        <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">
                            TixEvent
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        {!isAdmin && (
                            <Link href="/" className={linkClass("/")}>
                                Eksplor Event
                            </Link>
                        )}
                        {isUser && (
                            <Link href="/history" className={linkClass("/history")}>
                                Riwayat Pesanan
                            </Link>
                        )}
                        {isAdmin && (
                            <Link
                                href="/admin"
                                className="text-purple-600 hover:text-purple-800 font-bold flex items-center bg-purple-50 px-3 py-1.5 rounded-lg transition-colors"
                            >
                                <Settings size={16} className="mr-2" /> Panel Admin
                            </Link>
                        )}
                    </div>

                    <div className="flex items-center space-x-4 min-w-[120px] justify-end">
                        {isGuest && (
                            <>
                                <button
                                    onClick={() => handleAuthButtonClick("login")}
                                    className="text-slate-600 hover:text-blue-600 font-medium px-4 py-2 transition-colors"
                                >
                                    Masuk
                                </button>
                                <button
                                    onClick={() => handleAuthButtonClick("register")}
                                    className="text-slate-600 hover:text-blue-600 font-medium px-4 py-2 transition-colors"
                                >
                                    Daftar
                                </button>
                            </>
                        )}

                        {loginSession && (
                            <div ref={menuRef} className="relative">
                                <button
                                    type="button"
                                    onClick={() => setMenuOpen((open) => !open)}
                                    aria-haspopup="menu"
                                    aria-expanded={menuOpen}
                                    className="flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-slate-100 transition-colors"
                                >
                                    <div className="hidden sm:flex flex-col items-end">
                                        <span className="text-sm font-bold text-slate-800">{loginSession.name}</span>
                                        <span
                                            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isAdmin ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                                                }`}
                                        >
                                            {isAdmin ? "Admin" : "User"}
                                        </span>
                                    </div>

                                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 border-2 border-white shadow-sm flex items-center justify-center text-blue-600">
                                        <User size={18} />
                                    </div>

                                    <ChevronDown
                                        size={16}
                                        className={`text-slate-400 transition-transform ${menuOpen ? "rotate-180" : ""}`}
                                    />
                                </button>

                                {menuOpen && (
                                    <div
                                        role="menu"
                                        className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-100 shadow-xl py-2 z-50"
                                    >
                                        <div className="px-4 py-2 border-b border-slate-100 mb-1 sm:hidden">
                                            <p className="text-sm font-bold text-slate-800 truncate">{loginSession.name}</p>
                                            <p className="text-xs text-slate-500">{isAdmin ? "Admin" : "User"}</p>
                                        </div>
                                        <button
                                            type="button"
                                            role="menuitem"
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
                                        >
                                            <LogOut size={16} /> Keluar
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}