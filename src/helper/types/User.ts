export type CoreUser = {
    id: number;
    name: string;
    email: string;
    isAdmin: boolean;
    verifiedAt: string | null;
};