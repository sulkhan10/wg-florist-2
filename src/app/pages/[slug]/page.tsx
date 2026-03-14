"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const InfoPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  const title = slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-black tracking-tight mb-12 text-center md:text-left">
            {title}
          </h1>

          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-8 font-sans">
            <p>
              Ini adalah halaman {title} untuk Florist Indah. Kami berdedikasi untuk memberikan pengalaman bunga terbaik di Jakarta.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h2 className="text-2xl font-display font-bold text-black pt-8">Komitmen Kami</h2>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <p>
              Di Florist Indah, kami percaya pada kekuatan bunga untuk mengubah suasana ruang dan perasaan. Setiap rangkaian dibuat dengan penuh kasih dan gairah.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default InfoPage;
