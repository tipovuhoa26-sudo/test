import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 px-6 border-t border-white/10 bg-black/20 text-center">
      <div className="max-w-7xl mx-auto">
        <p className="text-gray-500 text-sm">
          © 2024 Zenith Design Course. All rights reserved.
        </p>
        <div className="flex justify-center gap-4 mt-4 text-sm text-gray-600">
          <a href="#" className="hover:text-gray-400">Điều khoản sử dụng</a>
          <a href="#" className="hover:text-gray-400">Chính sách bảo mật</a>
        </div>
      </div>
    </footer>
  );
};