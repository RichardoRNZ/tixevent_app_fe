import dayjs from "dayjs";

dayjs.locale("id");

export const parseDate = (s: string) => dayjs(s);

export const date = (s: string) => parseDate(s).format("D MMM YYYY");

export const hour = (s: string) => parseDate(s).format("HH.mm");

const idrFormatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
});

export const idrCurrency = (val: number | string): string => {
    const amount = Number(val);
    return idrFormatter.format(Number.isFinite(amount) ? amount : 0);
};

