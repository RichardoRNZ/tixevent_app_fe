import { SeatItem } from "@/helper/types/Event";

type Coordinate = { row: number; col: number };

const parsePosition = (position: string | null): Coordinate | null => {
    const m = position?.match(/^\(\s*(\d+)\s*,\s*(\d+)\s*\)$/);
    return m ? { row: Number(m[1]), col: Number(m[2]) } : null;
};

const rowLabel = (row: number): string => {
    let label = "";
    let n = row;
    while (n > 0) {
        const rem = (n - 1) % 26;
        label = String.fromCharCode(65 + rem) + label;
        n = Math.floor((n - 1) / 26);
    }
    return label || String(row);
};

type Props = {
    seats: SeatItem[];
    selectedIds: Set<string>;
    onToggle: (seat: SeatItem) => void;
};

export default function SeatMap({ seats, selectedIds, onToggle }: Props) {
    const rows = new Map<number, Map<number, SeatItem>>();
    let minCol = Infinity;
    let maxCol = -Infinity;

    for (const seat of seats) {
        const coord = parsePosition(seat.position);
        if (!coord) continue;
        if (!rows.has(coord.row)) rows.set(coord.row, new Map());
        rows.get(coord.row)!.set(coord.col, seat);
        minCol = Math.min(minCol, coord.col);
        maxCol = Math.max(maxCol, coord.col);
    }

    const sortedRows = [...rows.entries()].sort(([a], [b]) => a - b);
    const columns = Number.isFinite(minCol)
        ? Array.from({ length: maxCol - minCol + 1 }, (_, i) => minCol + i)
        : [];

    const isBooked = (status: string): boolean => status === "Booked";

    return (
        <div>
            <div className="w-full h-12 bg-gradient-to-b from-slate-200 to-transparent rounded-t-3xl flex items-center justify-center font-bold text-slate-400 tracking-widest mb-16 border-t-4 border-slate-300">
                PANGGUNG
            </div>

            <div className="overflow-x-auto pt-2 pb-4">
                <div className="flex flex-col gap-3 w-fit mx-auto">
                {sortedRows.map(([row, bySeatCol]) => (
                    <div key={row} className="flex gap-2 items-center">
                        <span className="sticky left-0 z-10 bg-white w-6 shrink-0 text-center font-bold text-slate-400 text-sm">{rowLabel(row)}</span>
                        {columns.map((col) => {
                            const seat = bySeatCol.get(col);
                            if (!seat) {
                                return <span key={col} className="w-10 h-10 shrink-0" aria-hidden="true" />;
                            }

                            const selected = selectedIds.has(seat.uuid);
                            const booked = isBooked(seat.status);
                            const base =
                                "w-10 h-10 shrink-0 rounded-t-lg rounded-b-sm border-2 flex items-center justify-center text-xs font-bold transition-all select-none";
                            const style = booked
                                ? "bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed"
                                : selected
                                    ? "bg-blue-500 text-white border-blue-600 scale-110 shadow-lg shadow-blue-500/40"
                                    : "border-slate-300 text-slate-600 hover:border-blue-500 hover:scale-110 cursor-pointer";

                            return (
                                <button
                                    key={seat.uuid}
                                    type="button"
                                    disabled={booked}
                                    onClick={() => onToggle(seat)}
                                    className={`${base} ${style}`}
                                    title={`${rowLabel(row)}${col}`}
                                >
                                    {col}
                                </button>
                            );
                        })}
                    </div>
                ))}
                </div>
            </div>
        </div>
    );
}
