import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
    currentPage: number;
    lastPage: number;
    onPageChange: (page: number) => void;
}

type PageToken = number | "ellipsis-start" | "ellipsis-end";

function buildTokens(current: number, last: number): PageToken[] {
    if (last <= 7) {
        return Array.from({ length: last }, (_, i) => i + 1);
    }

    const tokens: PageToken[] = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(last - 1, current + 1);

    if (start > 2) tokens.push("ellipsis-start");
    for (let p = start; p <= end; p++) tokens.push(p);
    if (end < last - 1) tokens.push("ellipsis-end");

    tokens.push(last);
    return tokens;
}

const baseItem =
    "min-w-10 h-10 px-3 inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors";
const idleItem = `${baseItem} bg-white border border-slate-200 text-slate-600 hover:border-blue-500 hover:text-blue-600`;
const disabledItem = `${baseItem} bg-slate-100 border border-slate-100 text-slate-300 cursor-not-allowed`;

export default function Pagination({ currentPage, lastPage, onPageChange }: PaginationProps) {
    if (lastPage <= 1) return null;

    return (
        <nav aria-label="Paginasi event" className="flex items-center justify-center gap-2 mt-12">
            <button
                type="button"
                aria-label="Halaman sebelumnya"
                disabled={currentPage <= 1}
                onClick={() => onPageChange(currentPage - 1)}
                className={currentPage <= 1 ? disabledItem : idleItem}
            >
                <ChevronLeft size={18} />
            </button>

            {buildTokens(currentPage, lastPage).map((token) =>
                typeof token === "string" ? (
                    <span key={token} className="min-w-10 h-10 inline-flex items-center justify-center text-slate-400">
                        …
                    </span>
                ) : token === currentPage ? (
                    <span
                        key={token}
                        aria-current="page"
                        className={`${baseItem} bg-blue-600 text-white shadow-lg shadow-blue-500/30`}
                    >
                        {token}
                    </span>
                ) : (
                    <button key={token} type="button" onClick={() => onPageChange(token)} className={idleItem}>
                        {token}
                    </button>
                )
            )}

            <button
                type="button"
                aria-label="Halaman berikutnya"
                disabled={currentPage >= lastPage}
                onClick={() => onPageChange(currentPage + 1)}
                className={currentPage >= lastPage ? disabledItem : idleItem}
            >
                <ChevronRight size={18} />
            </button>
        </nav>
    );
}
