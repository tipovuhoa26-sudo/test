import { GOOGLE_SHEET_WEBAPP_URL } from '../constants';
import { OrderData, PaymentStatusResponse } from '../types';

export const createOrder = async (order: OrderData): Promise<boolean> => {
  const formData = new URLSearchParams();
  formData.append('orderId', order.orderId);
  formData.append('name', order.name);
  formData.append('email', order.email);
  formData.append('phone', order.phone);
  formData.append('amount', order.amount.toString());
  formData.append('status', 'PENDING');

  try {
    // We use no-cors because Google Apps Script Web App usually doesn't return CORS headers for POST 
    // when accessed directly from browser fetch without a proxy. 
    // The script WILL execute, but we won't get a readable response.
    // We assume success if no network error is thrown.
    await fetch(GOOGLE_SHEET_WEBAPP_URL, {
      method: 'POST',
      body: formData,
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return true;
  } catch (error) {
    console.error('Error creating order:', error);
    return false;
  }
};

export const checkPaymentStatus = async (orderId: string): Promise<PaymentStatusResponse> => {
  try {
    const url = `${GOOGLE_SHEET_WEBAPP_URL}?orderId=${encodeURIComponent(orderId)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }

    const data: PaymentStatusResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error checking status:', error);
    return { status: 'UNKNOWN' };
  }
};
