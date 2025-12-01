import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative px-6 py-20 lg:py-32 flex flex-col items-center text-center max-w-5xl mx-auto">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-pink-300 text-sm font-medium mb-8 backdrop-blur-sm animate-fade-in">
        <Sparkles size={16} />
        <span>Khóa học thiết kế UI/UX số 1 năm 2024</span>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight animate-fade-in [animation-delay:200ms]">
        <span className="block text-white">Làm chủ tư duy</span>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
          Thiết kế Đỉnh cao
        </span>
      </h1>
      
      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 animate-fade-in [animation-delay:400ms]">
        Biến ý tưởng thành hiện thực với quy trình làm việc chuyên nghiệp.
        Học cách tạo ra giao diện Glassmorphism, 3D interactions và hơn thế nữa.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center animate-fade-in [animation-delay:600ms]">
        <a 
          href="#order"
          className="group relative px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl font-bold text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all hover:-translate-y-1 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500 ease-out skew-x-12 -ml-4"></div>
          <span className="relative flex items-center gap-2">
            Đăng ký ngay <ArrowRight size={20} />
          </span>
        </a>
        <a 
          href="#features"
          className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-semibold text-white hover:bg-white/10 transition-all hover:-translate-y-1"
        >
          Xem lộ trình
        </a>
      </div>
      
      <div className="mt-16 p-6 glass-panel rounded-2xl w-full max-w-4xl mx-auto shadow-2xl animate-fade-in [animation-delay:800ms]">
        <img 
          src="https://picsum.photos/1200/600" 
          alt="Course Dashboard Preview" 
          className="rounded-lg w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
        />
      </div>
    </section>
  );
};