const SEAT_ROWS = 6;
const SEAT_COLS = 12;

export default function EventDetailSkeleton() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse" aria-busy="true">
            <div className="h-5 w-24 bg-slate-200 rounded mb-6" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <div className="h-9 w-2/3 bg-slate-200 rounded mb-4" />
                        <div className="flex flex-wrap gap-4 mb-4">
                            <div className="h-4 w-44 bg-slate-100 rounded" />
                            <div className="h-4 w-64 bg-slate-100 rounded" />
                        </div>
                        <div className="space-y-2 mb-6">
                            <div className="h-4 w-full bg-slate-100 rounded" />
                            <div className="h-4 w-4/5 bg-slate-100 rounded" />
                        </div>
                        <hr className="border-slate-100 mb-6" />

                        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
                            <div className="space-y-2">
                                <div className="h-5 w-28 bg-slate-200 rounded" />
                                <div className="h-4 w-64 bg-slate-100 rounded" />
                            </div>
                            <div className="h-9 w-64 bg-slate-100 rounded-lg" />
                        </div>

                        <div className="w-full h-12 bg-slate-100 rounded-t-3xl mb-16" />

                        <div className="flex flex-col items-center gap-3 overflow-hidden pb-4">
                            {Array.from({ length: SEAT_ROWS }, (_, row) => (
                                <div key={row} className="flex gap-2 items-center">
                                    <div className="w-6 h-4 bg-slate-100 rounded" />
                                    {Array.from({ length: SEAT_COLS }, (_, col) => (
                                        <div key={col} className="w-10 h-10 shrink-0 rounded-t-lg rounded-b-sm bg-slate-200" />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <div className="h-6 w-40 bg-slate-200 rounded mb-4" />
                        <div className="border-t border-slate-100 pt-4 space-y-3 mb-6">
                            <div className="h-12 w-full bg-slate-100 rounded-xl" />
                            <div className="h-12 w-full bg-slate-100 rounded-xl" />
                        </div>
                        <div className="border-t border-slate-200 pt-4 space-y-3 mb-6">
                            <div className="h-4 w-full bg-slate-100 rounded" />
                            <div className="h-5 w-full bg-slate-200 rounded" />
                        </div>
                        <div className="h-12 w-full bg-slate-200 rounded-xl" />
                    </div>
                </div>
            </div>
        </div>
    );
}
