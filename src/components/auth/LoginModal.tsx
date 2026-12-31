"use client";
import { useEffect, useState } from "react";
import { X, ShieldCheck, Loader2 } from "lucide-react";
import Swal from "sweetalert2";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/helper/api/Api";

import Modal from "../ui/Modal";

const RESEND_COOLDOWN = 60;

const toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3500,
    timerProgressBar: true,
});

const notify = (message: string, icon: "success" | "info" = "info") => {
    toast.fire({ icon, title: message });
};

function authErrorMessage(err: unknown, mode: "login" | "register" | "verify"): string {
    if (!(err instanceof ApiError)) return err instanceof Error ? err.message : "Terjadi kesalahan";
    if (err.status === 0) return "Tidak bisa terhubung ke server";
    if (err.status === 429) return "Terlalu banyak percobaan, coba lagi nanti";
    if (mode === "login") {
        if (err.status === 401) return "Email atau password salah";
        if (err.status === 403) return "Akun terkunci sementara karena terlalu banyak salah password. Coba lagi dalam 30 menit";
        if (err.status === 409) return "Akun ini sedang login di perangkat lain";
    }
    if (mode === "verify" && err.status === 400) return "Kode OTP salah atau sudah kedaluwarsa";
    return err.message;
}

export default function LoginModal() {
    const { isModalOpen, closeModal, login, isRegister, handleModalType, register, verifyEmail, resendOtp } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState("");
    const [otp, setOtp] = useState("");
    const [verifying, setVerifying] = useState(false); 
    const [cooldown, setCooldown] = useState(0); 

    useEffect(() => {
        if (cooldown <= 0) return;
        const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
        return () => clearTimeout(t);
    }, [cooldown]);

    const reset = () => {
        setEmail("");
        setPassword("");
        setName("");
        setOtp("");
        setError("");
        setVerifying(false);
        setCooldown(0);
    }

    const validate = (): string => {
        if (verifying) {
            return otp.trim() ? "" : "Kode OTP wajib diisi";
        }
        if (isRegister && !name.trim()) return "Nama lengkap wajib diisi";
        if (!email.trim()) return "Email wajib diisi";
        if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Format email tidak valid";
        if (!password) return "Password wajib diisi";
        return "";
    };

    const handleSubmit = async () => {
        setError("");
        const invalid = validate();
        if (invalid) {
            setError(invalid);
            return;
        }
        setLoading(true);
        try {
            if (verifying) {
                await verifyEmail(email, otp.trim());
                setVerifying(false);
                setOtp("");
                setPassword("");
                handleModalType("login");
                notify("Email terverifikasi. Silakan masuk.", "success");
            } else if (isRegister) {
                await register(name.trim(), email.trim(), password);
                setVerifying(true);
                setCooldown(RESEND_COOLDOWN);
                notify("Kode OTP sudah dikirim ke email kamu.", "success");
            } else {
                await login(email.trim(), password);
                reset();
            }
        } catch (err) {
       
            if (!verifying && !isRegister && err instanceof ApiError && err.message === "User not verified") {
                setVerifying(true);
                notify("Email belum diverifikasi. Masukkan kode OTP, atau kirim ulang.");
            } else {
                setError(authErrorMessage(err, verifying ? "verify" : isRegister ? "register" : "login"));
            }
        } finally {
            setLoading(false);
        }
    }
    const handleResend = async () => {
        if (cooldown > 0) return;
        setError("");
        setLoading(true);
        try {
            await resendOtp(email.trim());
            setCooldown(RESEND_COOLDOWN);
            notify("Kode OTP baru sudah dikirim.", "success");
        } catch (err) {
            if (err instanceof ApiError && err.status === 429) setCooldown(RESEND_COOLDOWN);
            setError(authErrorMessage(err, "verify"));
        } finally {
            setLoading(false);
        }
    }
    const switchMode = (type: "login" | "register") => {
        setError("");
        setVerifying(false);
        setCooldown(0);
        handleModalType(type);
    }
    const handleClose = () => {
        reset();
        closeModal();
    };

    const title = verifying ? "Verifikasi Email" : isRegister ? "Daftar Akun" : "Selamat Datang";
    const subtitle = verifying
        ? `Masukkan kode OTP yang dikirim ke ${email}`
        : isRegister ? "Buat akun baru untuk mulai booking tiket" : "Masuk untuk mulai booking tiket";
    const submitLabel = verifying ? "Verifikasi" : isRegister ? "Daftar" : "Masuk ke Sistem";

    return (
        <Modal open={isModalOpen} onClose={handleClose} maxWidth="max-w-sm" closeOnBackdrop={false}>
            <button
                type="button"
                onClick={handleClose}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-800 bg-slate-100 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            >
                <X size={16} />
            </button>
            <div className="text-center mb-8">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                    <ShieldCheck size={26} />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">{title}</h2>
                <p className="text-slate-500 text-sm mt-1">{subtitle}</p>
            </div>
            <form noValidate onSubmit={(e) => { e.preventDefault(); if (!loading) handleSubmit(); }} className="space-y-4">
                {error && (
                    <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                        {error}
                    </div>
                )}

                {verifying ? (
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Kode OTP</label>
                        <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            placeholder="Masukkan kode OTP"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 tracking-widest"
                        />
                    </div>
                ) : (
                    <>
                        {isRegister && (
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Lengkap</label>
                                <input
                                    type="text"
                                    autoComplete="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Masukkan nama lengkap"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
                            <input
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Masukkan email"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
                            <input
                                type="password"
                                autoComplete={isRegister ? "new-password" : "current-password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Masukkan password"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl mt-2 transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
                >
                    {loading && <Loader2 size={18} className="animate-spin" />}
                    {loading ? "Memproses..." : submitLabel}
                </button>

                {verifying ? (
                    <p className="text-center text-sm text-slate-500">
                        Tidak menerima kode?{" "}
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={loading || cooldown > 0}
                            className="text-blue-600 font-semibold hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
                        >
                            {cooldown > 0 ? `Kirim ulang (${cooldown}s)` : "Kirim ulang"}
                        </button>
                    </p>
                ) : (
                    <p className="text-center text-sm text-slate-500">
                        {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
                        <button
                            type="button"
                            onClick={() => switchMode(isRegister ? "login" : "register")}
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            {isRegister ? "Masuk" : "Daftar"}
                        </button>
                    </p>
                )}
            </form>
        </Modal>
    );
}