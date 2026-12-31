export default function EventGridSkeleton() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" aria-busy="true">
            {Array.from({ length: 9 }, (_, i) => (
                <div
                    key={i}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm animate-pulse"
                >
                    <div className="h-48 bg-slate-200" />
                    <div className="p-6 space-y-3">
                        <div className="h-5 w-3/4 bg-slate-200 rounded" />
                        <div className="h-4 w-full bg-slate-100 rounded" />
                        <div className="h-4 w-1/2 bg-slate-100 rounded" />
                        <div className="h-10 w-full bg-slate-100 rounded-lg mt-4" />
                    </div>
                </div>
            ))}
        </div>
    );
}
