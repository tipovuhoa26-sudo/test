// Replace this with your deployed Google Apps Script Web App URL
export const GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzXpReT82v1aQ-YV8V1b2Z2y9_example_id/exec'; 

export const BANK_INFO = {
  bankName: 'MB Bank',
  accountNumber: '999988886666',
  accountName: 'NGUYEN VAN A',
  template: 'compact' // 'compact', 'qr_only', 'print'
};

// Generate a QR code URL for Vietnamese banks using VietQR API (quickchart or similar service wrapper)
// Format: https://img.vietqr.io/image/<BANK_ID>-<ACCOUNT_NO>-<TEMPLATE>.png?amount=<AMOUNT>&addInfo=<CONTENT>&accountName=<NAME>
export const getVietQRUrl = (amount: number, content: string) => {
  const bankId = 'MB'; // Example: MB Bank
  const accountNo = BANK_INFO.accountNumber;
  const template = 'compact2';
  return `https://img.vietqr.io/image/${bankId}-${accountNo}-${template}.png?amount=${amount}&addInfo=${encodeURIComponent(content)}&accountName=${encodeURIComponent(BANK_INFO.accountName)}`;
};
