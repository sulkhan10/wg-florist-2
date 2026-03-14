"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { blogPosts } from '@/lib/data';

const BlogListingPage = () => {
  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-black tracking-tight mb-4">
              Blog Kami
            </h1>
            <p className="text-gray-500">Inspirasi, tips, dan kabar terbaru dari Florist Indah.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {blogPosts.map((post) => (
              <article key={post.slug} className="group cursor-pointer">
                <Link href={`/blogs/news/${post.slug}`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 mb-6 rounded-sm">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      {post.date}
                    </p>
                    <h2 className="text-2xl font-display font-bold text-black leading-tight group-hover:text-gray-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="inline-block text-xs font-bold uppercase tracking-widest border-b border-black pb-1 pt-4">
                      Baca Selengkapnya
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BlogListingPage;
