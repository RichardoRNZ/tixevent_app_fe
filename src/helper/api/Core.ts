import { CoreUser } from "../types/User";
import { http } from "./Api";
import { BookingRequest, BookingResponse } from "../types/Booking";

const BASE_URL = process.env.NEXT_PUBLIC_CORE_API_URL!; // contoh: http://localhost:8081/api



export type LoginResponse = { token: string; user: CoreUser; message: string };

export const authApi = {
    login: (email: string, password: string) =>
        http<LoginResponse>(BASE_URL, "/auth/login", { method: "POST", data: { email, password } }),

    register: (name: string, email: string, password: string) =>
        http<CoreUser>(BASE_URL, "/auth/register", { method: "POST", data: { name, email, password } }),

    verifyEmail: (email: string, otp: string) =>
        http<void>(BASE_URL, "/auth/verify-email", { method: "POST", data: { email, otp } }),

    resendOtp: (email: string) =>
        http<void>(BASE_URL, "/auth/resend-otp", { method: "POST", data: { email } }),

    profile: (token: string) =>
        http<CoreUser>(BASE_URL, "/auth/profile", { method: "GET", token }),

    logout: (token: string) =>
        http<{ message: string }>(BASE_URL, "/auth/logout", { method: "POST", token }),
}
export const coreApi = {
    createBooking : (bookingPayload : BookingRequest, token : string)=>
        http<BookingResponse>(BASE_URL, "/bookings", { method: "POST", data: {
                ...bookingPayload,
                seatDetailsIds: Array.from(bookingPayload.seatDetailsIds),
                seatNumbers: Array.from(bookingPayload.seatNumbers),
            },
            token,
        }),
    
} 
