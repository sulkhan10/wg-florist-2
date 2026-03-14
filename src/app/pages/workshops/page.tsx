"use client";

import React from 'react';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { services } from '@/lib/data';
import Link from 'next/link';
import { motion } from 'framer-motion';

const WorkshopsPage = () => {
  const data = services.workshops;

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <Image src={data.image} alt="Workshops Hero" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-7xl font-display font-bold text-white tracking-tight mb-6"
          >
            {data.title}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl text-white/90 font-sans max-w-2xl mx-auto"
          >
            {data.description}
          </motion.p>
        </div>
      </section>

      {/* Workshop Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.items.map((item, index) => (
              <div key={index} className="bg-[#FBF9F9] p-8 md:p-12 flex flex-col items-center text-center">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-black mb-4 leading-tight">
                  {item.title}
                </h2>
                <div className="flex items-center space-x-4 text-[10px] font-bold uppercase tracking-widest text-accent mb-8">
                  <span>{item.duration}</span>
                  <span className="w-1 h-1 bg-accent rounded-full" />
                  <span>{item.price}</span>
                </div>
                <p className="text-gray-500 font-sans mb-10 leading-relaxed italic">
                  "{item.description}"
                </p>
                
                <div className="w-full text-left space-y-4 mb-12">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-black">Pengalamannya Termasuk:</h4>
                  <ul className="space-y-3">
                    {item.includes.map((inc, i) => (
                      <li key={i} className="flex items-start space-x-3 text-sm text-gray-500 font-sans">
                        <span className="w-1.5 h-1.5 bg-black rounded-full mt-2 flex-shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link 
                  href="/pages/contact" 
                  className="mt-auto bg-black text-white px-12 py-5 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors w-full"
                >
                  Pesan Sekarang
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center max-w-2xl mx-auto border-t border-gray-100 pt-16">
            <h3 className="text-xl md:text-2xl font-display font-bold mb-6">Workshop Privat</h3>
            <p className="text-gray-500 font-sans mb-10">
              Untuk grup berjumlah 4 orang atau lebih, kami menawarkan pengalaman workshop privat yang dapat disesuaikan. Sempurna untuk acara bridal shower, ulang tahun, atau team building perusahaan.
            </p>
            <Link 
              href="/pages/contact" 
              className="inline-block border-b-2 border-black pb-1 text-xs font-bold uppercase tracking-widest hover:text-gray-500 transition-colors font-sans"
            >
              Tanya Tentang Acara Privat
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default WorkshopsPage;
