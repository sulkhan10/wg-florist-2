"use client";

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-6xl md:text-8xl font-display font-bold mb-8">404</h1>
        <p className="text-xl md:text-2xl text-gray-500 mb-12 max-w-md">
          Oops! The page you're looking for seems to have wilted away.
        </p>
        <Link 
          href="/" 
          className="bg-black text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
        >
          Return Home
        </Link>
      </div>
      <Footer />
    </main>
  );
}
