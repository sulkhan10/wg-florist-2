"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getBlogPost } from '@/lib/data';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

const BlogDetailPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <main className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Artikel tidak ditemukan.</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      <article className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link 
            href="/blogs/news" 
            className="inline-flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors mb-12"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Blog</span>
          </Link>

          <header className="mb-12 text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-4">
              {post.date}
            </p>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-black leading-tight tracking-tight mb-8">
              {post.title}
            </h1>
          </header>

          <div className="relative aspect-[21/9] overflow-hidden bg-gray-100 mb-16 rounded-sm">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-8 font-sans">
            <p className="text-xl text-black font-medium leading-relaxed italic">
              {post.excerpt}
            </p>
            <div className="whitespace-pre-line">
              {post.content}
            </div>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>

          <div className="mt-20 pt-12 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-xs font-bold uppercase tracking-widest">Share:</span>
              <button className="text-gray-400 hover:text-black transition-colors text-sm underline">Instagram</button>
              <button className="text-gray-400 hover:text-black transition-colors text-sm underline">Facebook</button>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
};

export default BlogDetailPage;
