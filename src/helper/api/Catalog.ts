import { EventDetails, EventItem, EventsResponse, Paginated } from "../types/Event";
import { http } from "./Api";

const BASE_URL = process.env.NEXT_PUBLIC_CATALOG_API_URL!;

export async function fetchEvents(
  params: { search: string; page: number },
  signal?: AbortSignal
): Promise<Paginated<EventItem>> {
  const json = await http<EventsResponse>(BASE_URL, "catalog/events", {
    method: "GET",
    params: {
      page: params.page,
      perPage: 9,
      search: params.search || undefined,
    },
    signal,
  });

  const data = json.data ?? {};
  const items = data.data ?? [];
  return {
    data: items,
    meta: {
      currentPage: data.currentPage ?? 1,
      lastPage: data.lastPage ?? 1,
      total: data.total ?? items.length,
    },
  };
}

export async function fetchEventDetails(eventUuid: string,
  signal?: AbortSignal): Promise<EventDetails> {
  const json = await http<EventsResponse>(BASE_URL, "catalog/detail", {
    method: "GET",
    params: { eventUuid },
    signal,
  });

  const data = json.data ?? {};
  return data;

}
