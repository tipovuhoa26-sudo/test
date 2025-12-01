import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { OrderForm } from './components/OrderForm';
import { PaymentModal } from './components/PaymentModal';
import { Footer } from './components/Footer';
import { OrderData } from './types';
import { Toaster } from 'react-hot-toast';

export default function App() {
  const [currentOrder, setCurrentOrder] = useState<OrderData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrderCreated = (order: OrderData) => {
    setCurrentOrder(order);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Optionally clear order or keep it for history
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-900 text-white selection:bg-pink-500 selection:text-white">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-white/10 px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">
              Zenith.
            </div>
            <a href="#order" className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-all border border-white/10 backdrop-blur-md">
              Đặt Mua Ngay
            </a>
          </div>
        </nav>

        <main className="pt-20">
          <Hero />
          <Features />
          <OrderForm onOrderCreated={handleOrderCreated} />
        </main>

        <Footer />
      </div>

      {currentOrder && (
        <PaymentModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          order={currentOrder}
        />
      )}
      
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
          },
        }}
      />
    </div>
  );
}