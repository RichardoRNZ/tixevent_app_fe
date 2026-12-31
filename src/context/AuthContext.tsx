"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { authApi, CoreUser } from "@/helper/api/Core";
type Role = "user" | "admin" | "guest";
type Session = { token: string; role: Role; name: string };
type Ctx = {
    loginSession: Session | null;
    ready: boolean;
    isModalOpen: boolean;
    isRegister: boolean;
    openModal: () => void;
    closeModal: () => void;
    handleModalType: (type:string) => void;
    login: (email: string, password: string) => Promise<Session>;
    logout: () => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    verifyEmail: (email: string, otp: string) => Promise<void>;
    resendOtp: (email: string) => Promise<void>;
};

const AuthContext = createContext<Ctx | null>(null);


function toSession(token: string, user: CoreUser): Session {
    return { token, role: user.isAdmin ? "admin" : "user", name: user.name };
}

function isTokenExpired(token: string): boolean {
    try {
        const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        return !!payload.exp && payload.exp * 1000 < Date.now();
    } catch { return true; }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [loginSession, setLoginSession] = useState<Session | null>(null);
    const [ready, setReady] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isRegister, setIsRegister] = useState(false);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            const token = localStorage.getItem("token");
            if (token && !isTokenExpired(token)) {
                try {
                    const user = await authApi.profile(token);
                    if (!cancelled) setLoginSession(toSession(token, user));
                } catch {
                    localStorage.removeItem("token");
                }
            } else if (token) {
                localStorage.removeItem("token");
            }
            if (!cancelled) setReady(true);
        })();
        return () => { cancelled = true; };
    }, []);

    const logout = async () => {
        const token = loginSession?.token ?? localStorage.getItem("token");
        if (token) await authApi.logout(token).catch(() => {});
        localStorage.removeItem("token");
        setLoginSession(null);
    }
    const login = async (email: string, password: string) => {
        const { token, user } = await authApi.login(email, password);
        const session = toSession(token, user);
        localStorage.setItem("token", token);
        setLoginSession(session);
        setIsModalOpen(false);
        setIsRegister(false);
        return session;
    }
    const handleModalType = (type:string) => {
        type === "login" ? setIsRegister(false) : setIsRegister(true);
    }
    const register = async (name: string, email: string, password: string) => {
        await authApi.register(name, email, password);
    }
    const verifyEmail = async (email: string, otp: string) => {
        await authApi.verifyEmail(email, otp);
    }
    const resendOtp = async (email: string) => {
        await authApi.resendOtp(email);
    }

    return (
        <AuthContext.Provider value={{
            loginSession, ready, isModalOpen, isRegister, login, logout,
            openModal: () => setIsModalOpen(true),
            closeModal  : () => setIsModalOpen(false),
            handleModalType,
            register, verifyEmail, resendOtp
        }}>
            {children}
        </AuthContext.Provider>
    );
}
export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("AuthContext is not provided");
    return ctx;
}
