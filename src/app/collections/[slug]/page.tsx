"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { getCollection } from '@/lib/data';

const CollectionPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  const collectionProducts = getCollection(slug);
  
  const title = slug.charAt(0).toUpperCase() + slug.slice(1).replace('-', ' ');

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-16 text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-black tracking-tight mb-4">
              {title}
            </h1>
            <p className="text-gray-500 max-w-lg">
              Jelajahi pilihan kurasi {title.toLowerCase()} kami untuk setiap momen. Pengiriman hari yang sama tersedia di seluruh Jakarta.
            </p>
          </div>

          {collectionProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-8">
              {collectionProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="py-32 text-center text-gray-400">
              Tidak ada produk ditemukan di koleksi ini.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CollectionPage;
