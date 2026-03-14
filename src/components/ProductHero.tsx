"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MoveRight, Star } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const ProductHero = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Ukuran Standar');
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: 'pure-grace-set',
      name: 'Set Hadiah Pure Grace',
      price: 750000,
      image: '/images/hero-gift-set.png',
      quantity: quantity,
      size: selectedSize
    });
    alert('Produk ditambahkan ke keranjang!');
  };

  return (
    <section className="bg-white border-b border-gray-100">
      <div className="flex flex-col lg:flex-row min-h-[90vh]">
        {/* Left: Image Side */}
        <div className="lg:w-3/5 relative bg-[#FBF9F9] flex flex-col">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image 
              src="/images/hero-gift-set.png" 
              alt="Set Hadiah Pure Grace" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          {/* Sub images placeholder for collage feel */}
          <div className="grid grid-cols-2 gap-px mt-px bg-gray-100">
            <div className="aspect-square relative overflow-hidden bg-white">
               <Image src="/images/product1.png" alt="Detail 1" fill className="object-cover" />
            </div>
            <div className="aspect-square relative overflow-hidden bg-white">
               <Image src="/images/product2.png" alt="Detail 2" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* Right: Product Details Side */}
        <div className="lg:w-2/5 p-8 md:p-16 lg:p-20 flex flex-col justify-center bg-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-black mb-4">Set Hadiah Pure Grace</h1>
            <p className="text-2xl font-sans text-gray-900 mb-8 font-medium">Rp 750.000</p>

            <div className="space-y-8 mb-10">
              {/* Size Selector */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-4">Ukuran</label>
                <div className="flex space-x-3">
                  {['Ukuran Standar', 'Ukuran Spesial'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
                        selectedSize === size 
                          ? 'bg-black text-white' 
                          : 'border border-gray-200 text-black hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description Snippet */}
              <div className="prose prose-sm font-sans text-gray-600 leading-relaxed">
                <p>
                  <strong>Anda akan mendapatkan:</strong> 4 Mawar Premium, 5 Mawar Semprot, 3 Disbuds, 
                  1 Krisan, 4 Karnasi, Berry Ivy. Dibungkus dengan indah, dihiasi dengan pita sesuai pilihan. 
                  Ditambah Cokelat Artisan, Lilin Aromaterapi, dan Teh Organik.
                </p>
              </div>

              {/* Afterpay-style notice */}
              <div className="text-[11px] font-sans text-gray-500 flex items-center bg-gray-50 px-4 py-2 rounded-sm border border-gray-100">
                <span>Atau 4 kali pembayaran bunga 0% dengan kartu kredit.</span>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex flex-col sm:flex-row items-stretch space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center border border-gray-200">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-4 hover:bg-gray-50 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold text-sm">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-4 hover:bg-gray-50 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center space-x-3"
              >
                <span>Tambah ke Keranjang</span>
                <MoveRight size={16} />
              </button>
            </div>

            {/* Same Day Delivery Counter-style text */}
            <div className="mt-12 pt-12 border-t border-gray-100 text-center">
               <h3 className="text-xl font-display font-bold mb-2">Pengiriman Hari yang Sama</h3>
               <p className="text-[10px] font-bold uppercase tracking-widest text-[#B49292] mb-6">Hanya tersedia untuk:</p>
               <div className="flex justify-center space-x-6">
                 <div className="flex flex-col items-center">
                    <span className="text-3xl font-display font-medium">02</span>
                    <span className="text-[10px] uppercase tracking-widest text-gray-400">Jam</span>
                 </div>
                 <span className="text-3xl font-display font-medium">:</span>
                 <div className="flex flex-col items-center">
                    <span className="text-3xl font-display font-medium">48</span>
                    <span className="text-[10px] uppercase tracking-widest text-gray-400">Menit</span>
                 </div>
                 <span className="text-3xl font-display font-medium">:</span>
                 <div className="flex flex-col items-center">
                    <span className="text-3xl font-display font-medium">32</span>
                    <span className="text-[10px] uppercase tracking-widest text-gray-400">Detik</span>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
