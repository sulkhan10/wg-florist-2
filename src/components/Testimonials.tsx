"use client";

import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center space-x-1 mb-8">
           {[...Array(5)].map((_, i) => (
             <Star key={i} size={24} fill="#FFD700" color="#FFD700" />
           ))}
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-black mb-6">Kami mencari bintang!</h2>
        <p className="text-gray-500 font-sans mb-10 max-w-xl mx-auto">
          Beritahu kami apa yang Anda pikirkan tentang bunga kami. Ulasan Anda sangat berarti bagi kami.
        </p>
        <button className="bg-black text-white px-10 py-5 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
          Jadilah yang pertama menulis ulasan
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
