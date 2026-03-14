"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, Calendar, MessageSquare, ArrowLeft, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  return (
    <main className="min-h-screen flex flex-col bg-white">
      <AnnouncementBar />
      <Header />
      
      <div className="container mx-auto px-4 py-12 md:py-24 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-12 gap-4">
           <h1 className="text-3xl md:text-5xl font-display font-bold text-black tracking-tight">Keranjang Anda</h1>
           <Link href="/collections/flowers" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors flex items-center space-x-2">
              <ArrowLeft size={14} />
              <span>Lanjut Belanja</span>
           </Link>
        </div>
        
        {cart.length === 0 ? (
          <div className="text-center py-32 bg-[#FBF9F9] rounded-sm">
            <p className="text-gray-400 mb-8 font-sans">Keranjang belanja Anda saat ini kosong.</p>
            <Link 
              href="/collections/flowers" 
              className="inline-block bg-black text-white px-12 py-5 text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors shadow-lg"
            >
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-10">
              <div className="hidden md:grid grid-cols-6 gap-4 pb-4 border-b border-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                <div className="col-span-3">Produk</div>
                <div className="text-center">Jumlah</div>
                <div className="text-right col-span-2">Total</div>
              </div>

              {cart.map((item) => (
                <div key={`${item.id}-${item.size}`} className="grid grid-cols-1 md:grid-cols-6 gap-6 items-center pb-8 border-b border-gray-50 group">
                  <div className="md:col-span-3 flex items-center space-x-6">
                    <div className="w-24 h-32 relative bg-gray-50 flex-shrink-0 overflow-hidden rounded-sm">
                      <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-black mb-1 font-sans">{item.name}</h3>
                      {item.size && (
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-sans mb-4">{item.size}</p>
                      )}
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] font-bold uppercase tracking-widest text-red-300 hover:text-red-500 transition-colors flex items-center space-x-1"
                      >
                        <Trash2 size={12} />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="flex items-center border border-gray-200">
                       <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-3 hover:bg-gray-50 transition-colors"
                       >
                        <Minus className="w-3 h-3" />
                       </button>
                       <span className="px-4 text-xs font-bold font-sans w-8 text-center">{item.quantity}</span>
                       <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-3 hover:bg-gray-50 transition-colors"
                       >
                        <Plus className="w-3 h-3" />
                       </button>
                    </div>
                  </div>

                  <div className="md:col-span-2 text-right font-bold font-sans text-lg">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </div>
                </div>
              ))}

              {/* Delivery & Special Instructions */}
              <div className="pt-12 space-y-12 bg-[#FBF9F9] p-8 md:p-12 rounded-sm border border-gray-50">
                 <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-black mb-6 font-sans flex items-center">
                       <Calendar className="w-4 h-4 mr-2 text-accent" />
                       Tanggal pengiriman yang diminta
                    </h3>
                    <div className="max-w-xs">
                       <input 
                         type="date" 
                         className="w-full border border-gray-200 p-4 text-xs font-bold uppercase tracking-widest focus:ring-1 focus:ring-black outline-none bg-white" 
                       />
                       <p className="text-[9px] text-gray-400 mt-3 font-sans uppercase tracking-[0.2em]">Pengiriman tersedia Senin—Sabtu</p>
                    </div>
                 </div>

                 <div>
                   <h3 className="text-[10px] font-bold uppercase tracking-widest text-black mb-6 font-sans flex items-center">
                      <MessageSquare className="w-4 h-4 mr-2 text-accent" />
                      Pesan kartu ucapan (Gratis)
                   </h3>
                   <textarea 
                      placeholder="Tulis pesan manis Anda di sini..."
                      rows={4}
                      className="w-full border border-gray-200 p-6 text-sm font-sans focus:ring-1 focus:ring-black outline-none bg-white resize-none"
                   />
                 </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white p-8 md:p-12 h-fit border border-gray-100 shadow-sm sticky top-32">
              <h2 className="text-xl font-display font-bold mb-10 pb-4 border-b border-gray-50">Ringkasan Pesanan</h2>
              <div className="space-y-6 mb-10">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                  <span className="text-gray-400">Subtotal ({cartCount} item)</span>
                  <span className="text-black">Rp {cartTotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                  <span className="text-gray-400">Pengiriman</span>
                  <span className="text-accent italic">Gratis (Jakarta)</span>
                </div>
              </div>
              
              <div className="pt-10 border-t border-gray-100 mb-12">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Estimasi Total</span>
                  <span className="text-3xl font-display font-bold text-black">Rp {cartTotal.toLocaleString('id-ID')}</span>
                </div>
                <p className="text-[9px] text-gray-300 uppercase tracking-widest">Termasuk PPN & Biaya Layanan</p>
              </div>

              <button className="w-full bg-black text-white py-6 text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl flex items-center justify-center space-x-3 group">
                <span>Lanjut ke Pembayaran</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="mt-10 flex flex-col items-center space-y-4">
                 <div className="flex items-center space-x-2 grayscale opacity-50">
                    <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
                    <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
                    <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
                 </div>
                 <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-300 text-center">Pembayaran Terenkripsi & Aman</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
};

export default CartPage;
