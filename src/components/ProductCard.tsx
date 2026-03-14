"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  price: string;
  image: string;
  badge?: string;
}

const ProductCard = ({ id, slug, name, price, image, badge }: ProductCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart({
      id,
      name,
      price: parseInt(price.replace(/[^0-9]/g, ''), 10),
      image,
      quantity: 1
    });
  };

  return (
    <div className="group relative">
      <Link href={`/products/${slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 rounded-sm">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {badge && (
            <div className="absolute top-3 left-3 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black font-sans">
              {badge}
            </div>
          )}
          
          {/* Quick Add Overlay (Desktop) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-x-0 bottom-0 p-4 transition-opacity duration-300 md:flex hidden justify-center"
          >
            <button 
              onClick={handleAddToCart}
              className="w-full bg-white/90 backdrop-blur-sm text-black py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-xl flex items-center justify-center space-x-2"
            >
              <ShoppingCart size={14} />
              <span>Tambah Cepat</span>
            </button>
          </motion.div>

          {/* Quick View / Detail Icon */}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
             <div className="bg-white/90 p-2 rounded-full">
                <Eye className="w-4 h-4 text-black" />
             </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <h3 className="text-sm font-medium text-black mb-1 font-sans hover:opacity-60 transition-opacity">
            {name}
          </h3>
          <p className="text-sm text-gray-500 font-sans">
            Mulai dari {price}
          </p>
        </div>
      </Link>
      
      {/* Mobile Quick Add */}
      <button 
        onClick={handleAddToCart}
        className="md:hidden mt-3 w-full border border-black/10 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors font-sans flex items-center justify-center space-x-2"
      >
        <ShoppingCart size={14} />
        <span>Tambah ke Keranjang</span>
      </button>
    </div>
  );
};

export default ProductCard;
