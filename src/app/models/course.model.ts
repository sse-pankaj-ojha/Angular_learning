export interface Course {
    id: number;
    title: string;
    description: string;
    price: number;
    duration: string;
    date?: string;
    img?: string;
    soldOut?: boolean;
}
