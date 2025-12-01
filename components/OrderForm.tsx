import React, { useState } from 'react';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { createOrder } from '../services/googleSheetService';
import { OrderData, PRODUCT_PRICE } from '../types';
import toast from 'react-hot-toast';

interface OrderFormProps {
  onOrderCreated: (order: OrderData) => void;
}

export const OrderForm: React.FC<OrderFormProps> = ({ onOrderCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const generateOrderId = () => {
    return `DH${Math.floor(100000 + Math.random() * 900000)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.email) {
      toast.error("Vui lòng điền đầy đủ thông tin");
      return;
    }

    setIsLoading(true);

    const newOrder: OrderData = {
      orderId: generateOrderId(),
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      amount: PRODUCT_PRICE,
    };

    const success = await createOrder(newOrder);

    setIsLoading(false);

    if (success) {
      toast.success("Đặt hàng thành công! Đang chuyển đến thanh toán...");
      onOrderCreated(newOrder);
      // Reset form usually, but maybe keep for UX context? Let's reset.
      setFormData({ name: '', phone: '', email: '' });
    } else {
      // Even if fetch fails (cors issues might mask success), we might want to proceed or warn.
      // But given we handle no-cors in service, failure here means network error really.
      toast.error("Có lỗi xảy ra khi kết nối. Vui lòng thử lại.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="order" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        
        <div className="grid md:grid-cols-2 gap-12 relative z-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Đăng ký Sở hữu Ngay</h2>
            <p className="text-gray-300 mb-8">
              Điền thông tin bên dưới để nhận mã kích hoạt khóa học và quà tặng đi kèm.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle className="text-green-400" size={18} />
                <span>Truy cập trọn đời + Update miễn phí</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle className="text-green-400" size={18} />
                <span>Bộ quà tặng UI Kit trị giá 2.000.000đ</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle className="text-green-400" size={18} />
                <span>Hoàn tiền trong 7 ngày nếu không hài lòng</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
               <div className="flex justify-between items-end">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Giá ưu đãi</div>
                    <div className="text-3xl font-bold text-white">499.000đ</div>
                  </div>
                  <div className="text-sm text-gray-500 line-through mb-1">1.299.000đ</div>
               </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Họ và Tên</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nguyễn Văn A"
                className="w-full px-4 py-3 rounded-xl glass-input transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Số điện thoại</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="0912345678"
                className="w-full px-4 py-3 rounded-xl glass-input transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@example.com"
                className="w-full px-4 py-3 rounded-xl glass-input transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 mt-4 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 rounded-xl font-bold text-lg shadow-lg shadow-pink-500/25 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Đang xử lý...
                </>
              ) : (
                "Xác nhận Đặt Hàng"
              )}
            </button>
            <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-1">
              <AlertCircle size={12} /> Thông tin của bạn được bảo mật tuyệt đối
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};