export interface User {
    username: string;
    name: string;
}

export interface Order {
    id: number;
    customer: string;
    total: number;
    status: 'New' | 'Processing' | 'Shipped';
}