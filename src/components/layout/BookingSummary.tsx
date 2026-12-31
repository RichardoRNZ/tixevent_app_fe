import { SeatItem } from "@/helper/types/Event";
import { idrCurrency } from "@/helper/util/format";
import { Armchair, Loader2, Lock } from "lucide-react";



type Props = {
    isLoggedIn: boolean;
    selected: SeatItem[];
    submitting: boolean;
    error: string | null;
    onSubmit: () => void;
    onLogin: () => void;
};

export default function BookingSummary({ isLoggedIn, selected, submitting, error, onSubmit, onLogin }: Props) {
  const hasPrice = selected.length > 0 && selected.every((s) => s.price != null);
  const total = selected.reduce((sum, s) => sum + Number(s.price ?? 0), 0);

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm sticky top-28">
      <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-4">Ringkasan Pesanan</h3>

      {!isLoggedIn ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Lock size={24}/>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            Silakan masuk atau daftar untuk mulai memilih kursi dan melakukan booking.
          </p>
          <button
            type="button"
            onClick={onLogin}
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors shadow-md"
          >
            Masuk Sekarang
          </button>
        </div>
      ) : (
        <>
          <div className="min-h-[100px] mb-4 space-y-3">
            {selected.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">Belum ada kursi yang dipilih.</p>
            ) : (
              selected.map((seat) => (
                <div key={seat.uuid} className="flex justify-between items-center bg-slate-50 border border-slate-200 p-3 rounded-xl">
                  <span className="font-bold text-slate-800 flex items-center gap-2">
                    <Armchair size={14} className="text-blue-500" /> Kursi {seat.seatNo}
                  </span>
                  <span className="text-sm font-semibold text-slate-600">
                    {seat.price != null ? idrCurrency(seat.price) : "-"}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-slate-200 pt-4 mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-slate-600">Total Tiket</span>
              <span className="font-bold text-slate-900">{selected.length}</span>
            </div>
            <div className="flex justify-between items-center gap-3">
              <span className="text-slate-600 whitespace-nowrap">Total Harga</span>
              <span className="font-bold text-lg text-blue-600 text-right">{hasPrice ? idrCurrency(total) : idrCurrency(0)}</span>
            </div>
          </div>

          {/* {error && <p className="text-sm text-red-600 mb-3">{error}</p>} */}

          <button
            onClick={onSubmit}
            disabled={selected.length === 0 || submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 size={18} className="animate-spin" />}
            {submitting ? "Memproses..." : "Buat Pesanan"}
          </button>
        </>
      )}
    </div>
  );
}