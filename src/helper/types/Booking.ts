export interface BookingRequest {
    seatDetailsIds : Set<string>;
    idempotencyKey : string;
    eventUuid : string;
    seatNumbers : Set<string>;
}
export interface BookingResponse {
  id: number;
  userId: number;
  noBooking: string;
  status: string;
  userName: string;
  eventName: string;
  idempotencyKey: string;
  expiresAt: string;     
  totalPrice: number;    
  bookingDetails: BookingDetail[];
}
export interface BookingDetail{
  id: number;
  bookingId: number;
  seatDetailsId: number;
  seatNumber: string;
  price: number;       
  isActive: boolean;  
}