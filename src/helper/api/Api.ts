import axios, { AxiosRequestConfig, isAxiosError } from "axios";


export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
    }
}
type Opts = Omit<AxiosRequestConfig, "baseURL" | "url"> & { token?: string | null };
export async function http<T>(baseUrl: string, path: string, opts: Opts = {}): Promise<T> {
    const { token, headers, ...rest } = opts;
    try {
        const res = await axios.request<T>({
            baseURL: baseUrl,
            url: path,
            timeout: 10000,
            ...rest,
            headers: {
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                ...headers,
            },
        });
        return res.data;
    } catch (err) {
        if (isAxiosError(err)) {
            const data = err.response?.data as { error?: string; message?: string } | undefined;
            const msg = data?.error ?? data?.message ?? err.message;
            throw new ApiError(err.response?.status ?? 0, msg);
        }
        throw err;
    }
}
