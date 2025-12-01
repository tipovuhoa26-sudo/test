import React from 'react';
import { Layers, Zap, Video, Users, Award, Smartphone } from 'lucide-react';

const features = [
  {
    icon: <Layers className="text-blue-400" />,
    title: "Tài nguyên Phong phú",
    desc: "Truy cập kho thư viện 500+ UI Kits, Icons và Templates cao cấp miễn phí trọn đời."
  },
  {
    icon: <Video className="text-pink-400" />,
    title: "Video 4K Chất lượng",
    desc: "Hơn 50 giờ học video chất lượng cao, quay dựng chuyên nghiệp, dễ hiểu."
  },
  {
    icon: <Zap className="text-yellow-400" />,
    title: "Thực hành Thực chiến",
    desc: "Làm dự án thực tế ngay trong khóa học để xây dựng Portfolio ấn tượng."
  },
  {
    icon: <Users className="text-green-400" />,
    title: "Cộng đồng Hỗ trợ",
    desc: "Tham gia Discord kín, được mentors review bài tập hàng tuần."
  },
  {
    icon: <Award className="text-purple-400" />,
    title: "Chứng chỉ Uy tín",
    desc: "Nhận chứng chỉ hoàn thành khóa học, được các công ty công nghệ công nhận."
  },
  {
    icon: <Smartphone className="text-red-400" />,
    title: "Học mọi lúc mọi nơi",
    desc: "Hệ thống học tập tối ưu trên cả Mobile, Tablet và Desktop."
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Tại sao chọn <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">Zenith?</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Chúng tôi không chỉ dạy công cụ, chúng tôi dạy tư duy thiết kế để bạn trở thành Senior Designer.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((item, idx) => (
          <div key={idx} className="glass-panel p-8 rounded-2xl hover:bg-white/10 transition-colors group">
            <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
            </div>
            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};