import { ArrowLeft, CloudOff, RotateCw, SearchX } from "lucide-react";
import Link from "next/link";

type Variant = "not-found" | "error";

type Props = {
    variant?: Variant;
    title?: string;
    description?: string;
    backHref?: string;
    backLabel?: string;
    onRetry?: () => void;
};

const DEFAULTS: Record<Variant, { title: string; description: string }> = {
    "not-found": {
        title: "Halaman Tidak Ditemukan",
        description: "Yang kamu cari tidak ada atau sudah tidak tersedia.",
    },
    error: {
        title: "Terjadi Kesalahan",
        description: "Ada masalah saat mengambil data. Coba lagi sebentar.",
    },
};

export default function StatusState({
    variant = "not-found",
    title,
    description,
    backHref = "/",
    backLabel = "Kembali ke Beranda",
    onRetry,
}: Props) {
    const Icon = variant === "error" ? CloudOff : SearchX;

    return (
        <div className="max-w-xl mx-auto px-4 py-20 text-center">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300 shadow-inner">
                <Icon size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">{title ?? DEFAULTS[variant].title}</h2>
            <p className="text-slate-500 mb-8">{description ?? DEFAULTS[variant].description}</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {onRetry && (
                    <button
                        type="button"
                        onClick={onRetry}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                    >
                        <RotateCw size={16} /> Coba Lagi
                    </button>
                )}
                <Link
                    href={backHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md shadow-blue-500/30 transition-colors"
                >
                    <ArrowLeft size={16} /> {backLabel}
                </Link>
            </div>
        </div>
    );
}
