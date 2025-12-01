export interface OrderData {
  orderId: string;
  name: string;
  email: string;
  phone: string;
  amount: number;
}

export interface PaymentStatusResponse {
  status: 'PENDING' | 'PAID' | 'FAILED' | 'UNKNOWN';
}

export const PRODUCT_PRICE = 499000;
