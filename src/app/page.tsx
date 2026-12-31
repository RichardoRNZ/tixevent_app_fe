import EventList from "./EventList";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Temukan Pengalaman{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Tak Terlupakan
          </span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8">
          Booking tiket konser dan pertunjukan dengan sistem pemilihan kursi real-time yang cepat dan aman.
        </p>
      </div>

      <EventList />
    </div>
  );
}
