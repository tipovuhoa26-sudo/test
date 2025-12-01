import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Loader2, PartyPopper } from 'lucide-react';
import { OrderData } from '../types';
import { getVietQRUrl } from '../constants';
import { checkPaymentStatus } from '../services/googleSheetService';
import toast from 'react-hot-toast';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderData;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, order }) => {
  const [paymentStatus, setPaymentStatus] = useState<'PENDING' | 'PAID'>('PENDING');
  const [copied, setCopied] = useState(false);

  // Poll for payment status
  useEffect(() => {
    if (!isOpen || paymentStatus === 'PAID') return;

    const intervalId = setInterval(async () => {
      const result = await checkPaymentStatus(order.orderId);
      if (result.status === 'PAID') {
        setPaymentStatus('PAID');
        toast.success("Thanh toán thành công! Kiểm tra email của bạn.");
        clearInterval(intervalId);
      }
    }, 3000); // Check every 3 seconds

    return () => clearInterval(intervalId);
  }, [isOpen, paymentStatus, order.orderId]);

  if (!isOpen) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Đã sao chép nội dung CK");
    setTimeout(() => setCopied(false), 2000);
  };

  const transferContent = `${order.orderId} ${order.phone}`;
  const qrUrl = getVietQRUrl(order.amount, transferContent);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-[#1e293b] w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-white/10 animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors z-10"
        >
          <X size={20} />
        </button>

        {paymentStatus === 'PAID' ? (
          <div className="p-12 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
               <PartyPopper className="text-green-500" size={40} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Thanh toán thành công!</h3>
            <p className="text-gray-400 mb-6">
              Cảm ơn bạn đã mua khóa học. Mã kích hoạt đã được gửi đến <strong>{order.email}</strong>.
            </p>
            <button 
              onClick={onClose}
              className="px-6 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-white font-medium transition-colors"
            >
              Hoàn tất
            </button>
          </div>
        ) : (
          <div className="p-8">
             <div className="text-center mb-6">
               <h3 className="text-xl font-bold text-white">Thanh toán Đơn hàng</h3>
               <p className="text-sm text-gray-400 mt-1">Vui lòng quét mã QR hoặc chuyển khoản</p>
             </div>

             {/* QR Code Section */}
             <div className="bg-white p-4 rounded-xl mb-6 mx-auto w-fit shadow-lg">
                <img 
                  src={qrUrl} 
                  alt="VietQR" 
                  className="w-48 h-48 object-contain"
                />
             </div>

             <div className="space-y-4">
               <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                 <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Số tiền</div>
                 <div className="text-2xl font-bold text-white tracking-tight">
                    {order.amount.toLocaleString('vi-VN')} đ
                 </div>
               </div>

               <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                 <div>
                    <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Nội dung chuyển khoản</div>
                    <div className="text-lg font-mono font-bold text-pink-400">{transferContent}</div>
                 </div>
                 <button 
                   onClick={() => handleCopy(transferContent)}
                   className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                   title="Sao chép"
                 >
                    {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                 </button>
               </div>
             </div>

             <div className="mt-8 flex items-center justify-center gap-2 text-sm text-blue-300 bg-blue-500/10 py-3 rounded-lg border border-blue-500/20">
               <Loader2 className="animate-spin" size={16} />
               <span>Đang chờ xác nhận thanh toán...</span>
             </div>
             
             <p className="text-xs text-gray-500 text-center mt-4">
               Hệ thống sẽ tự động xác nhận trong vài giây sau khi chuyển khoản thành công.
             </p>
          </div>
        )}
      </div>
    </div>
  );
};