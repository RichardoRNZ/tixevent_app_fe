import EventDetailSkeleton from "@/components/layout/EventDetailSkeleton";
import { Suspense } from "react";
import EventDetail from "./EventDetail";

async function EventDetailLoader({ params }: { params: Promise<{ uuid: string }> }) {
  const { uuid } = await params;
  return <EventDetail uuid={uuid} />;
}

export default function EventDetailPage({ params }: { params: Promise<{ uuid: string }> }) {
  return (
    <Suspense fallback={<EventDetailSkeleton />}>
      <EventDetailLoader params={params} />
    </Suspense>
  );
}
