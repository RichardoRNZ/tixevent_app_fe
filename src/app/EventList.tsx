"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import EventGrid from "@/components/layout/EventGrid";
import EventGridSkeleton from "@/components/layout/EventGridSkeleton";
import Pagination from "@/components/layout/Pagination";
import { fetchEvents } from "@/helper/api/Catalog";
import { EventItem } from "@/helper/types/Event";

const DEBOUNCE_MS = 400;

export default function EventList() {
  const [page, setPage] = useState(1);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (search === query) return;

    const timer = setTimeout(() => {
      setLoading(true);
      setPage(1);
      setQuery(search);
    }, DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [search, query]);

  useEffect(() => {
    const controller = new AbortController();

    fetchEvents({ search: query, page }, controller.signal)
      .then((result) => {
        setEvents(result.data);
        setLastPage(result.meta.lastPage);
        setError(null);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Terjadi kesalahan");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [page, query]);

  const handlePageChange = (next: number) => {
    setLoading(true);
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="max-w-xl mx-auto relative mb-12">
        <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Cari nama event atau lokasi..."
          className="w-full pl-12 pr-5 py-4 rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <EventGridSkeleton />
      ) : error ? (
        <p className="text-center text-slate-500 py-16">Gagal memuat event: {error}</p>
      ) : (
        <>
          <EventGrid events={events} />
          <Pagination currentPage={page} lastPage={lastPage} onPageChange={handlePageChange} />
        </>
      )}
    </>
  );
}
