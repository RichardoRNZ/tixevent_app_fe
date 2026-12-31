import { EventItem } from "@/helper/types/Event";
import { SearchX } from "lucide-react";
import EventCard from "./EventCard";

export default function EventGrid({ events }: { events: EventItem[] }) {
    if (!events || events.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300 shadow-inner">
                    <SearchX size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Event Tidak Ditemukan</h3>
                <p className="text-slate-500">Belum ada event yang tersedia saat ini.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events && events.length >0 && events.map((event) => (
                <EventCard key={event.uuid} event={event} />
            ))}
        </div>
    );
}
