"use client";

import Link from 'next/link';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import ProductHero from '@/components/ProductHero';
import Footer from '@/components/Footer';
import OccasionSlider from '@/components/OccasionSlider';
import Testimonials from '@/components/Testimonials';
import InstagramFeed from '@/components/InstagramFeed';
import { products, services } from '@/lib/data';
import { Truck, Gift, Flower2 } from 'lucide-react';

export default function Home() {
  const bestSellers = products.filter(p => p.badge === 'Terlaris');

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      {/* Welcome Hero Banner */}
      <Hero backgroundImage="/images/hero.png" />

      {/* Rich Text / Intro Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-black mb-8 tracking-tight">
            Florist Lokal Jakarta Anda
          </h2>
          <p className="text-gray-500 text-lg md:text-xl leading-relaxed mb-12 font-sans">
            Di floristindah, kami percaya setiap momen berhak mendapatkan sentuhan keindahan alam. 
            Dari studio kami yang asri di Jakarta, kami menyediakan rangkaian bunga luar biasa 
            yang menangkap esensi setiap kesempatan.
          </p>
          <Link 
            href="/collections/flowers" 
            className="inline-block border-b-2 border-black pb-1 text-xs font-bold uppercase tracking-widest hover:text-gray-500 hover:border-gray-500 transition-all font-sans"
          >
            Lihat Koleksi Bunga Kami
          </Link>
        </div>
      </section>

      {/* Shop by Occasion */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-4">Cari Berdasarkan Momen</h2>
            <div className="w-12 h-[2px] bg-accent mx-auto"></div>
          </div>
          <OccasionSlider />
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="py-16 md:py-32 bg-[#FBF9F9]">
        <div className="container mx-auto px-4">
          <div className="flex items-baseline justify-between mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">Terlaris</h2>
            <Link href="/collections/best-sellers" className="text-sm font-bold uppercase tracking-widest border-b border-black pb-1 hover:opacity-60 transition-opacity">
              Lihat Semua
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Highlight - Direct Sell from flowerdose reference */}
      <section className="py-12 bg-white border-y border-gray-100">
          <div className="container mx-auto px-0">
             <div className="text-center py-12">
                <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-2">Produk Pilihan Bulan Ini</h2>
                <h3 className="text-3xl md:text-4xl font-display font-bold">Koleksi Pure Grace</h3>
             </div>
             <ProductHero />
          </div>
      </section>

      {/* Service Banners - Workshops */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <Image 
          src={services.workshops.image} 
          alt="Workshops" 
          fill 
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-xl text-white">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 tracking-tight leading-tight">
              {services.workshops.title}
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90 font-sans">
              {services.workshops.description}
            </p>
            <Link 
              href="/pages/workshops" 
              className="inline-block border-b-2 border-white pb-1 text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-all font-sans"
            >
              {services.workshops.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Service Banners - Split (Weddings & Corporate) */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="aspect-square relative group overflow-hidden">
          <Image src={services.weddings.image} alt="Weddings" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-center p-8">
            <div className="text-white">
              <h3 className="text-2xl md:text-4xl font-display font-bold mb-4 tracking-tight">{services.weddings.title}</h3>
              <p className="text-sm md:text-base mb-8 opacity-90 max-w-sm mx-auto font-sans">{services.weddings.description}</p>
              <Link href="/pages/weddings" className="inline-block border-b border-white pb-1 text-xs font-bold uppercase tracking-widest font-sans">{services.weddings.cta}</Link>
            </div>
          </div>
        </div>
        <div className="aspect-square relative group overflow-hidden">
          <Image src={services.corporate.image} alt="Corporate" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-center p-8">
            <div className="text-white">
              <h3 className="text-2xl md:text-4xl font-display font-bold mb-4 tracking-tight">{services.corporate.title}</h3>
              <p className="text-sm md:text-base mb-8 opacity-90 max-w-sm mx-auto font-sans">{services.corporate.description}</p>
              <Link href="/pages/corporate" className="inline-block border-b border-white pb-1 text-xs font-bold uppercase tracking-widest font-sans">{services.corporate.cta}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <Testimonials />

      {/* Instagram Feed */}
      <InstagramFeed />

      {/* Benefits Bar */}
      <section className="py-16 md:py-24 bg-white border-t border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            <div className="flex flex-col items-center text-center">
              <Truck className="w-8 h-8 mb-6 text-black" />
              <h3 className="text-xs font-bold uppercase tracking-widest mb-3 font-sans">Pengiriman Hari yang Sama</h3>
              <p className="text-xs text-gray-400 font-sans">Pengiriman Senin–Sabtu ke seluruh Jakarta.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Gift className="w-8 h-8 mb-6 text-black" />
              <h3 className="text-xs font-bold uppercase tracking-widest mb-3 font-sans">Kartu Ucapan Gratis</h3>
              <p className="text-xs text-gray-400 font-sans">Kartu pesan gratis untuk setiap pesanan.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Flower2 className="w-8 h-8 mb-6 text-black" />
              <h3 className="text-xs font-bold uppercase tracking-widest mb-3 font-sans">Bunga Segar Setiap Hari</h3>
              <p className="text-xs text-gray-400 font-sans">Bunga musiman pilihan tangan dari pasar lokal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 md:py-32 bg-accent">
          <div className="max-w-2xl mx-auto text-center px-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Bergabung dengan Kabar Bunga Kami</h2>
            <p className="text-gray-600 mb-8">Dapatkan inspirasi floral, tips perawatan bunga, dan penawaran eksklusif langsung di kotak masuk Anda.</p>
            <form className="flex flex-col md:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Alamat email Anda" 
                className="flex-1 px-6 py-4 border border-gray-200 outline-none focus:border-black transition-colors"
                required
              />
              <button className="bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
                Daftar Sekarang
              </button>
            </form>
          </div>
      </section>

      <Footer />
    </main>
  );
}
