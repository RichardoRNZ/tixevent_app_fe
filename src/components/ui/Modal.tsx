"use client";
import { useEffect, useState, ReactNode } from "react";

type Props = {
    open: boolean;
    onClose: () => void;
    maxWidth?: string;
    zIndex?: string;
    closeOnBackdrop?: boolean;
    children: ReactNode;
};

export default function Modal({
    open,
    onClose,
    maxWidth = "max-w-md",
    zIndex = "z-[100]",
    closeOnBackdrop = true,
    children,
}: Props) {
    const [mounted, setMounted] = useState(open);
    const [show, setShow] = useState(false);
    useEffect(() => {
        if (open) {
            setMounted(true);
            const t = setTimeout(() => setShow(true), 10);
            return () => clearTimeout(t);
        }
        setShow(false);
        const t = setTimeout(() => setMounted(false), 200);
        return () => clearTimeout(t);
    }, [open]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    if (!mounted) return null;
    return (
        <div
            role="dialog"
            aria-modal="true"
            className={`fixed inset-0 ${zIndex} flex items-center justify-center`}
        >

            <div
                onClick={closeOnBackdrop ? onClose : undefined}
                className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-200 ${show ? "opacity-100" : "opacity-0"
                    }`}
            />

            <div
                className={`bg-white rounded-3xl shadow-2xl w-full ${maxWidth} p-8 relative z-10 mx-4 transition-all duration-200 ${show ? "opacity-100 scale-100" : "opacity-0 scale-95"
                    }`}
            >
                {children}
            </div>
        </div>
    );
}