"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import { Search, User, ShoppingCart, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { products } from '@/lib/data';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();

  const navLinks = [
    { name: 'Bunga', href: '/collections/flowers' },
    { name: 'Hadiah', href: '/collections/gifts' },
    { name: 'Workshop', href: '/pages/workshops' },
    { name: 'Pernikahan', href: '/pages/weddings' },
    { name: 'Perusahaan', href: '/pages/corporate' },
    { name: 'Tentang Kami', href: '/pages/our-story' },
    { name: 'Blog Kami', href: '/blogs/news' },
  ];

  const filteredProducts = searchQuery.length > 2 
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-x-0 top-0 bg-white z-[100] border-b border-gray-200 shadow-xl"
          >
            <div className="container mx-auto px-4 py-8">
              <div className="flex items-center border-b-2 border-black mb-8 px-2">
                <Search className="w-6 h-6 text-gray-400" />
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Ketik produk yang Anda cari..." 
                  className="w-full py-4 px-6 text-xl md:text-2xl font-sans focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}>
                  <X className="w-8 h-8" />
                </button>
              </div>

              {searchQuery.length > 2 && (
                <div className="max-h-[60vh] overflow-y-auto">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6">Hasil Pencarian</h3>
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredProducts.map(product => (
                        <Link 
                          key={product.id} 
                          href={`/products/${product.id}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center space-x-4 p-4 hover:bg-gray-50 transition-colors rounded-sm"
                        >
                          <div className="relative w-16 h-16 flex-shrink-0">
                            <NextImage src={product.image} alt={product.name} fill className="object-cover" />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm tracking-tight">{product.name}</h4>
                            <p className="text-xs text-gray-400 font-sans">{product.price}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="py-12 text-center text-gray-400">Tidak ada produk yang ditemukan untuk "{searchQuery}"</p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Row */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left: Menu Trigger (Mobile) & Search (Desktop) */}
        <div className="flex-1 flex items-center">
          <button className="md:hidden mr-4" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <button 
            className="flex items-center space-x-2 group"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search className="w-5 h-5 group-hover:text-accent transition-colors" />
            <span className="hidden lg:block text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-black">Cari</span>
          </button>
        </div>

        {/* Center: Logo */}
        <div className="flex-[2] md:flex-1 flex justify-center text-center">
          <Link href="/">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-tight text-black flex items-center">
              floristindah<span className="text-accent">.</span>
            </h1>
          </Link>
        </div>

        {/* Right: User (Desktop) & Shopping Cart */}
        <div className="flex-1 flex items-center justify-end space-x-4 md:space-x-6">
          <Link href="/login" className="hidden md:flex items-center space-x-2 group hover:text-accent transition-colors">
            <User className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">Masuk</span>
          </Link>
          <Link href="/cart" className="hover:text-accent transition-colors relative group">
            <ShoppingCart className="w-6 h-6 md:w-5 md:h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-black text-white text-[9px] md:text-[10px] w-4 h-4 rounded-full flex items-center justify-center group-hover:bg-accent transition-colors"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </div>
      </div>

      {/* Navigation - Desktop (Centered below logo) */}
      <nav className="hidden md:block pb-4">
        <ul className="container mx-auto px-4 flex items-center justify-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                href={link.href}
                className="text-[11px] font-bold uppercase tracking-widest hover:text-gray-400 transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black bg-opacity-50 z-[60]"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-white z-[70] p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-display font-bold">floristindah.</h2>
                <button onClick={() => setIsMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative mb-8">
                <input 
                  type="text" 
                  placeholder="Cari produk..." 
                  className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-colors"
                />
                <Search className="absolute right-0 top-2 w-5 h-5 text-gray-400" />
              </div>

              <ul className="space-y-6 flex-1">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-lg font-medium uppercase tracking-wider block"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 border-t border-gray-100">
                <Link href="/login" className="flex items-center space-x-3 text-lg font-medium" onClick={() => setIsMenuOpen(false)}>
                  <User className="w-6 h-6" />
                  <span>Masuk / Daftar</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
