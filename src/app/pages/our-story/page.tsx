"use client";

import AnnouncementBar from '@/components/AnnouncementBar';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { services } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';

const AboutPage = () => {
  const data = services.about;

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      {/* Narrative Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] bg-gray-100 rounded-sm overflow-hidden order-2 md:order-1">
              <Image src={data.image} alt="floristindah" fill className="object-cover" />
            </div>
            
            <div className="space-y-12 order-1 md:order-2">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-accent font-sans">{data.subtitle}</h4>
                <h1 className="text-4xl md:text-7xl font-display font-bold text-black tracking-tight">{data.title}</h1>
              </div>
              
              <div className="prose prose-lg text-gray-600 font-sans leading-relaxed space-y-8 max-w-none">
                {data.narrative.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 pt-12 border-t border-gray-100">
                {data.highlights.map((h, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <span className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                    <span className="text-sm font-bold uppercase tracking-widest text-black font-sans">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Video / Studio Banner */}
      <section className="py-12 bg-[#FBF9F9]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="relative aspect-video bg-black overflow-hidden group">
             {/* Placeholder for video */}
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border-2 border-white flex items-center justify-center text-white scale-100 group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[20px] border-l-white border-b-[10px] border-b-transparent ml-2"></div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Explore CTA */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-display font-bold mb-10">Mulai Perjalanan Bunga Anda</h2>
          <Link 
            href="/collections/best-sellers" 
            className="inline-block bg-black text-white px-12 py-5 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors font-sans"
          >
            Lihat Produk Terlaris Kami
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AboutPage;
