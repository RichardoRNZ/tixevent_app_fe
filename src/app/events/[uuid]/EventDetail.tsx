"use client";

import BookingSummary from "@/components/layout/BookingSummary";
import EventDetailSkeleton from "@/components/layout/EventDetailSkeleton";
import SeatMap from "@/components/layout/SeatMap";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/helper/api/Api";
import { fetchEventDetails } from "@/helper/api/Catalog";
import { EventDetails, SeatItem } from "@/helper/types/Event";
import { date, hour } from "@/helper/util/format";
import StatusState from "@/components/ui/StatusState";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { coreApi } from "@/helper/api/Core";
import { BookingRequest } from "@/helper/types/Booking";
import Swal from "sweetalert2";

const MAX_SEATS = 4;

export default function EventDetail({ uuid }: { uuid: string }) {
    const { loginSession, openModal } = useAuth();

    const [event, setEvent] = useState<EventDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<"not_found" | "failed" | null>(null);
    const [reloadKey, setReloadKey] = useState(0);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [selectedSeatNumber, setSelectedSeatNumber] = useState<Set<string>>(new Set());
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const idempotencyKey = useRef<string | null>(null);
    const isLoggedIn = Boolean(loginSession?.token && loginSession?.token != '');
    const token = loginSession?.token;


    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setLoadError(null);

        fetchEventDetails(uuid, controller.signal)
            .then(setEvent)
            .catch((e: unknown) => {
                if (controller.signal.aborted) return;
                setLoadError(e instanceof ApiError && e.status === 404 ? "not_found" : "failed");
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [uuid, reloadKey]);

   
    const handleSubmit = async () => {
        if (!isLoggedIn || !token || !event || selectedIds.size === 0 || submitting) return;
        idempotencyKey.current ??= crypto.randomUUID();
        setSubmitting(true);
        setError(null);

        const payload: BookingRequest = {
            seatDetailsIds: selectedIds,
            idempotencyKey: idempotencyKey.current,
            eventUuid: event.uuid,
            seatNumbers: selectedSeatNumber,
        };

        try {
            const res = await coreApi.createBooking(payload, token);
            await Swal.fire({
                icon: "success",
                title: "Booking berhasil",
                text: `No. booking: ${res.noBooking}`,
            });
            idempotencyKey.current = null;
            setSelectedIds(new Set());
            setSelectedSeatNumber(new Set());
            setReloadKey((k) => k + 1);
        } catch (e: unknown) {
            const message = e instanceof ApiError ? e.message : "Gagal membuat booking. Coba lagi.";
            setError(message);
            Swal.fire({ icon: "error", title: "Booking gagal", text: message });
        } finally {
            setSubmitting(false);
        }
    };

    const handleToggle = useCallback((seat: SeatItem) => {
        idempotencyKey.current = null;
        setError(null);
        setSelectedIds((prev) => {
            const next = new Set(prev);
            if (next.has(seat.uuid)) {
                next.delete(seat.uuid);
            } else {
                if (next.size >= MAX_SEATS) {
                    setError(`Maksimal ${MAX_SEATS} kursi per pesanan.`);
                    return prev;
                }
                next.add(seat.uuid);
            }
            return next;
        });
        setSelectedSeatNumber((prev) => {
            const next = new Set(prev);
            if (next.has(seat.seatNo)) {
                next.delete(seat.seatNo);
            } else if (prev.size < MAX_SEATS) {
                next.add(seat.seatNo);
            }
            return next;
        });
    }, []);

    if (loading) {
        return <EventDetailSkeleton />;
    }

    if (loadError === "failed") {
        return (
            <StatusState
                variant="error"
                title="Gagal Memuat Event"
                description="Terjadi masalah saat mengambil data event. Coba lagi sebentar."
                backLabel="Kembali ke Daftar Event"
                onRetry={() => setReloadKey((k) => k + 1)}
            />
        );
    }

    if (loadError === "not_found" || !event) {
        return (
            <StatusState
                variant="not-found"
                title="Event Tidak Ditemukan"
                description="Event yang kamu cari tidak ada atau sudah tidak tersedia."
                backLabel="Kembali ke Daftar Event"
            />
        );
    }

    const selected = event.seats.filter((s) => selectedIds.has(s.uuid));

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link href="/" className="text-slate-500 hover:text-slate-800 mb-6 inline-flex items-center font-medium transition-colors">
                <ArrowLeft size={16} className="mr-2" /> Kembali
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">{event.name}</h2>
                        <div className="flex flex-wrap items-center text-sm text-slate-600 gap-4 mb-4">
                            <span className="flex items-center gap-2">
                                <Calendar size={14} className="text-blue-500" />
                                {date(event.eventDate)}, {hour(event.eventDate)} WIB
                            </span>
                            <span className="flex items-center gap-2">
                                <MapPin size={14} className="text-red-500" />
                                {event.venue.name}, {event.venue.address}
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 mb-6">{event.desc}</p>
                        <hr className="border-slate-100 mb-6" />

                        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">Pilih Kursi</h3>
                                <p className="text-sm text-slate-500">
                                    Pilih kursi yang tersedia. Maks {MAX_SEATS} kursi per pesanan.
                                </p>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-medium text-slate-600 bg-slate-50 px-4 py-2 rounded-lg">
                                <span className="flex items-center gap-2"><i className="w-4 h-4 rounded-md border-2 border-slate-300" /> Tersedia</span>
                                <span className="flex items-center gap-2"><i className="w-4 h-4 rounded-md bg-blue-500 border-2 border-blue-600" /> Dipilih</span>
                                <span className="flex items-center gap-2"><i className="w-4 h-4 rounded-md bg-slate-200 border-2 border-slate-300" /> Terisi</span>
                            </div>
                        </div>

                        <SeatMap
                            seats={event.seats}
                            selectedIds={selectedIds}
                            onToggle={handleToggle}
                        />
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <BookingSummary
                        isLoggedIn={isLoggedIn}
                        selected={selected}
                        submitting={submitting}
                        error={error}
                        onSubmit={handleSubmit}
                        onLogin={openModal}
                    />
                </div>
            </div>
        </div>
    );
}
