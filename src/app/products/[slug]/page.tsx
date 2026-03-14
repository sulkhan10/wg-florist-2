"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getProductBySlug, getAddOns } from '@/lib/data';
import { ShoppingBag, Truck, Calendar, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetailPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const addons = getAddOns();
  
  const [selectedSize, setSelectedSize] = useState(product?.sizes ? product.sizes[0].label : '');

  if (!product) {
    return (
      <main className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 font-sans">Produk tidak ditemukan.</p>
        </div>
        <Footer />
      </main>
    );
  }

  const currentPrice = product.sizes?.find(s => s.label === selectedSize)?.price || product.price;

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            {/* Image Gallery */}
            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden rounded-sm">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="pb-8 border-b border-gray-100 mb-8">
                {product.badge && (
                  <span className="inline-block bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black mb-4 font-sans">
                    {product.badge}
                  </span>
                )}
                <h1 className="text-3xl md:text-5xl font-display font-bold text-black mb-4 tracking-tight">
                  {product.name}
                </h1>
                <p className="text-xl text-gray-600 font-sans">
                  Mulai dari {currentPrice}
                </p>
                <div className="mt-4 flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 font-sans">
                  <span>Tersedia cicilan untuk pesanan di atas Rp 500.000</span>
                </div>
              </div>

              {/* Dose Selectors */}
              <div className="mb-12">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-black mb-4 font-sans">Pilih Ukuran</h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes?.map((size) => (
                    <button
                      key={size.label}
                      onClick={() => setSelectedSize(size.label)}
                      className={`px-8 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all font-sans ${
                        selectedSize === size.label 
                        ? 'border-black bg-black text-white' 
                        : 'border-gray-200 text-gray-400 hover:border-black hover:text-black'
                      }`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="prose prose-sm text-gray-500 mb-12 font-sans max-w-none">
                <p>{product.description}</p>
                <div className="mt-6 space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-black">Yang Termasuk:</h4>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Bunga musiman pilihan florist kami</li>
                    <li>Kemasan khas Florist Indah</li>
                    <li>Kartu ucapan gratis</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6 mb-12">
                <button className="w-full bg-black text-white py-5 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors flex items-center justify-center space-x-3 font-sans">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Tambah ke Keranjang — {currentPrice}</span>
                </button>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 text-[10px] uppercase font-bold tracking-widest text-gray-400 border border-gray-100 p-4 font-sans">
                    <Truck className="w-4 h-4" />
                    <span>Pengiriman Hari yang Sama</span>
                  </div>
                  <div className="flex items-center space-x-3 text-[10px] uppercase font-bold tracking-widest text-gray-400 border border-gray-100 p-4 font-sans">
                    <Calendar className="w-4 h-4" />
                    <span>Kartu Ucapan Gratis</span>
                  </div>
                </div>
              </div>

              {/* Add-ons Carousel (Make It Extra Special) */}
              <div className="pt-12 border-t border-gray-100">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-black mb-8 font-sans">Buat Lebih Spesial</h3>
                <div className="flex space-x-4 overflow-x-auto pb-6 hide-scrollbar">
                  {addons.map((addon) => (
                    <div key={addon.id} className="flex-shrink-0 w-32 group">
                      <div className="relative aspect-square bg-gray-50 mb-3 rounded-sm overflow-hidden">
                        <Image src={addon.image} alt={addon.name} fill className="object-cover" />
                        <button className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          <Check className="w-3 h-3 text-black" />
                        </button>
                      </div>
                      <h4 className="text-[10px] font-bold uppercase tracking-tight text-black truncate mb-1">{addon.name}</h4>
                      <p className="text-[10px] text-gray-400 font-sans">{addon.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </main>
  );
};

export default ProductDetailPage;
