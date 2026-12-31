import { EventItem } from "@/helper/types/Event";
import { date, hour } from "@/helper/util/format";
import { Calendar, Flame, MapPin, Ticket } from "lucide-react";
import Link from "next/link";

export default function EventCard({ event }: { event: EventItem }) {
    const soldOut = event.availableSeats <= 0;
    const almostOut = !soldOut && event.availableSeats <= 10;

    return (
        <Link
            href={`/events/${event.uuid}`}
            className="group block bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
        >
            <div className="h-48 bg-slate-200 relative overflow-hidden">
                {event.imageUrl && (
                    <img
                        src={event.imageUrl}
                        alt={event.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                )}
                <div
                    className={`absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1 ${soldOut || almostOut ? "text-red-600" : "text-slate-700"
                        }`}
                >
                    {almostOut ? <Flame size={14} /> : <Ticket size={14} className="text-blue-500" />}
                    {soldOut ? "Habis" : `Sisa ${event.availableSeats} Kursi`}
                </div>
            </div>

            <div className="p-6">
                <h3 className="font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
                    {event.name}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4">{event.desc}</p>

                <div className="flex flex-col gap-1.5 text-sm text-slate-500 mb-4">
                    <span className="flex items-center gap-2">
                        <Calendar size={14} className="text-slate-400 shrink-0" />
                        {date(event.eventDate)}, {hour(event.eventDate)} WIB
                    </span>
                    <span className="flex items-center gap-2">
                        <MapPin size={14} className="text-slate-400 shrink-0" />
                        <span className="line-clamp-1">{event.venue.name}</span>
                    </span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <p className="text-xs text-slate-400">
                        Kapasitas {event.totalSeats.toLocaleString("id-ID")}
                    </p>
                    <span
                        className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${soldOut
                                ? "bg-slate-100 text-slate-400"
                                : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
                            }`}
                    >
                        {soldOut ? "Habis" : "Beli Tiket"}
                    </span>
                </div>
            </div>
        </Link>
    );
} 
