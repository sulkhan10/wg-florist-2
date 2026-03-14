"use client";

import React from 'react';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { services } from '@/lib/data';
import Link from 'next/link';
import { motion } from 'framer-motion';

const WeddingsPage = () => {
  const data = services.weddings;

  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F7]">
      <AnnouncementBar />
      <Header />
      
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <Image src={data.image} alt="Weddings Hero" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-white/10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-8xl font-display font-medium text-black tracking-tight mb-8"
          >
            Pernikahan
          </motion.h1>
          <Link 
            href="/pages/contact" 
            className="inline-block bg-black text-white px-12 py-5 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors font-sans"
          >
            {data.cta}
          </Link>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-black mb-10 leading-tight">
              {data.subtitle}
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 font-sans leading-relaxed space-y-8">
              <p>{data.description}</p>
              <p>
                Dari acara pemberkatan yang intim hingga perayaan ballroom yang megah, tim florist kami 
                bekerja sama erat dengan Anda untuk mewujudkan visi Anda. Kami spesialisasi dalam 
                desain yang romantis dan rimbun yang mencerminkan kisah cinta unik dan gaya Anda.
              </p>
            </div>
          </div>

          {/* Mixed Media Gallery Placeholder */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <div className="aspect-[4/5] relative bg-gray-200">
              <Image src="/images/product1.png" alt="Wedding 1" fill className="object-cover" />
            </div>
            <div className="flex flex-col space-y-8">
              <div className="aspect-square relative bg-gray-200">
                <Image src="/images/product2.png" alt="Wedding 2" fill className="object-cover" />
              </div>
              <div className="aspect-square relative bg-gray-200">
                <Image src="/images/product3.png" alt="Wedding 3" fill className="object-cover" />
              </div>
            </div>
          </div>

          <div className="text-center bg-white p-12 md:p-20 shadow-sm border border-gray-100">
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-6">Telah Dimuat Di</h3>
            <p className="text-sm text-gray-400 font-sans mb-12 uppercase tracking-widest font-bold">VOGUE · HARPER'S BAZAAR · THE LANE</p>
            <Link 
              href="/pages/contact" 
              className="inline-block border-b-2 border-black pb-1 text-xs font-bold uppercase tracking-widest hover:text-gray-500 transition-colors font-sans"
            >
              Mulai Rencanakan Pernikahan Anda
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default WeddingsPage;
