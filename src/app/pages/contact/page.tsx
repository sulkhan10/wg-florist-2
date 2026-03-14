"use client";

import React from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Mail, MapPin, Phone, Instagram, Facebook } from 'lucide-react';

const ContactPage = () => {
  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-2xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-7xl font-display font-bold text-black tracking-tight">Hubungi Kami</h1>
            <p className="text-gray-500 font-sans text-lg">
              Kami siap membantu Anda dengan segala kebutuhan bunga Anda. Baik itu untuk acara pernikahan, dekorasi kantor, atau hadiah spesial.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Contact Information */}
            <div className="space-y-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-black">
                    <MapPin className="w-5 h-5" />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Lokasi Kami</h3>
                  </div>
                  <p className="text-gray-500 font-sans leading-relaxed">
                    Jl. Kemang Raya No. 123,<br />
                    Jakarta Selatan, 12730<br />
                    Indonesia
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-black">
                    <Mail className="w-5 h-5" />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Email</h3>
                  </div>
                  <p className="text-gray-500 font-sans leading-relaxed">
                    hello@websitegan.com<br />
                    partnerships@websitegan.com
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-black">
                    <Phone className="w-5 h-5" />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Telepon</h3>
                  </div>
                  <p className="text-gray-500 font-sans leading-relaxed">
                    +62 21 1234 5678<br />
                    Senin - Sabtu, 09:00 - 18:00
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-black">
                    <Instagram className="w-5 h-5" />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Media Sosial</h3>
                  </div>
                  <div className="flex space-x-4">
                    <a href="https://instagram.com/websitegan" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors">
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-black transition-colors">
                      <Facebook className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="aspect-video bg-gray-100 rounded-sm relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-sans text-sm italic">
                  [Google Maps - Jakarta Selatan]
                </div>
                {/* Real map could be embedded here */}
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#FBF9F9] p-8 md:p-12 rounded-sm space-y-10">
              <div className="space-y-2">
                <h2 className="text-3xl font-display font-bold text-black">Kirim Pesan</h2>
                <p className="text-gray-500 font-sans text-sm">Isi formulir di bawah ini dan kami akan segera menghubungi Anda.</p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Nama Lengkap</label>
                    <input 
                      type="text" 
                      className="w-full bg-white border-none p-4 text-sm font-sans focus:ring-1 focus:ring-black outline-none transition-all"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Alamat Email</label>
                    <input 
                      type="email" 
                      className="w-full bg-white border-none p-4 text-sm font-sans focus:ring-1 focus:ring-black outline-none transition-all"
                      placeholder="nama@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subjek</label>
                  <select className="w-full bg-white border-none p-4 text-sm font-sans focus:ring-1 focus:ring-black outline-none transition-all appearance-none cursor-pointer">
                    <option>Pertanyaan Umum</option>
                    <option>Wedding & Event</option>
                    <option>Layanan Korporat</option>
                    <option>Masalah Pesanan</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pesan Anda</label>
                  <textarea 
                    rows={6}
                    className="w-full bg-white border-none p-4 text-sm font-sans focus:ring-1 focus:ring-black outline-none transition-all resize-none"
                    placeholder="Tuliskan pesan Anda di sini..."
                  ></textarea>
                </div>

                <button className="w-full bg-black text-white py-5 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors font-sans mt-4">
                  Kirim Pesan Sekarang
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

export default ContactPage;
