export type Venue = {
  uuid: string;
  name: string;
  location: string; 
  address: string;
};

export type EventItem = {
  uuid: string;
  code: string;
  name: string;
  desc: string;
  eventDate: string; 
  imageUrl: string | null;
  venueId: number;
  totalSeats: number;
  availableSeats: number;
  venue: Venue;
};

export type SeatItem ={
  uuid : string;
  seatNo : string;
  position : string;
  status : string;
  price : number;
}

export type EventDetails = {
  uuid: string;
  code: string;
  name: string;
  desc: string;
  eventDate: string;
  imageUrl: string | null;
  venueId: number;
  seats: SeatItem[];
  venue: Venue;
};

export type Paginated<T> = {
  data: T[];
  meta: { currentPage: number; lastPage: number; total: number };
};

export interface EventsPaginator {
  data?: EventItem[];
  currentPage?: number;
  lastPage?: number;
  total?: number;
}

export interface EventsResponse {
  status?: number;
  data?: any;
}