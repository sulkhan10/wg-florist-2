"use client";

import React from 'react';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { services } from '@/lib/data';
import Link from 'next/link';

const CorporatePage = () => {
  const data = services.corporate;

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <Image src={data.image} alt="Corporate Hero" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/50" />
        <div className="container mx-auto px-4 relative z-10 text-white">
          <h1 className="text-4xl md:text-7xl font-display font-bold tracking-tight mb-6">
            {data.title}
          </h1>
          <p className="text-lg md:text-2xl font-sans max-w-2xl opacity-90">
            {data.description}
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="py-20 md:py-32 bg-white text-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
            {data.sections.map((section) => (
              <div key={section.id} className="space-y-6">
                <div className="aspect-[4/5] relative bg-gray-100 mb-8 rounded-sm overflow-hidden">
                  <Image src={data.image} alt={section.title} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <h2 className="text-2xl font-display font-bold">{section.title}</h2>
                <p className="text-gray-500 font-sans leading-relaxed">
                  {section.desc}
                </p>
                <Link 
                  href="/pages/contact" 
                  className="inline-block border-b border-black pb-1 text-xs font-bold uppercase tracking-widest font-sans"
                >
                  Pelajari Lebih Lanjut
                </Link>
              </div>
            ))}
          </div>

          {/* Lead Gen Form Placeholder */}
          <div className="mt-32 bg-[#FBF9F9] p-12 md:p-24 rounded-sm">
            <div className="max-w-2xl mx-auto text-center space-y-12">
              <div className="space-y-4">
                <h3 className="text-3xl md:text-5xl font-display font-bold">Ajukan Konsultasi</h3>
                <p className="text-gray-500 font-sans">Biarkan kami membantu Anda meningkatkan citra perusahaan Anda dengan keindahan bunga.</p>
              </div>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <input type="text" placeholder="Nama" className="bg-white p-4 text-sm font-sans outline-none focus:ring-1 focus:ring-black" />
                <input type="email" placeholder="Email" className="bg-white p-4 text-sm font-sans outline-none focus:ring-1 focus:ring-black" />
                <input type="text" placeholder="Perusahaan" className="bg-white p-4 text-sm font-sans outline-none focus:ring-1 focus:ring-black md:col-span-2" />
                <textarea placeholder="Bagaimana kami bisa membantu?" rows={4} className="bg-white p-4 text-sm font-sans outline-none focus:ring-1 focus:ring-black md:col-span-2"></textarea>
                <button className="bg-black text-white py-5 text-xs font-bold uppercase tracking-widest md:col-span-2 hover:bg-gray-800 transition-colors">
                  Kirim Pertanyaan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CorporatePage;
