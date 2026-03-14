"use client";

import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Toko Kami': [
      { name: 'Jl. Kemang Raya No. 123, Jakarta Selatan', href: '#' },
      { name: 'Email: hello@websitegan.com', href: 'mailto:hello@websitegan.com' },
    ],
    'Informasi': [
      { name: 'Tentang Kami', href: '/pages/our-story' },
      { name: 'Kontak', href: '/pages/contact' },
      { name: 'Panduan Pengiriman', href: '/pages/delivery' },
      { name: 'Workshop', href: '/pages/workshops' },
      { name: 'Pernikahan', href: '/pages/weddings' },
      { name: 'Blog', href: '/blogs/news' },
    ],
    'Layanan Pelanggan': [
      { name: 'Kebijakan Pengembalian', href: '/policies/refund' },
      { name: 'Syarat & Ketentuan', href: '/policies/terms' },
      { name: 'Kebijakan Privasi', href: '/policies/privacy' },
    ],
  };

  return (
    <footer className="bg-footer text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="md:col-span-1 lg:col-span-2 space-y-6">
            <h1 className="text-3xl font-display font-bold tracking-tight">
              floristindah<span className="text-gray-500">.</span>
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Toko bunga terbaik di Jakarta. Mengirim rangkaian bunga musiman yang indah ke seluruh penjuru kota.
            </p>
            <div className="flex items-center space-x-6">
              <Link href="https://instagram.com/websitegan" className="hover:text-gray-400 transition-colors" title="Instagram"><Instagram className="w-5 h-5" /></Link>
              <Link href="https://tiktok.com/@websitegan" className="hover:text-gray-400 transition-colors" title="TikTok">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.85.51-1.44 1.43-1.58 2.41-.01 1.05.74 2.05 1.79 2.22 1.05.15 2.1-.42 2.54-1.36.19-.38.29-.81.3-1.24-.01-4.26.01-8.52-.03-12.78z"/>
                </svg>
              </Link>
              <Link href="https://facebook.com/websitegan" className="hover:text-gray-400 transition-colors" title="Facebook"><Facebook className="w-5 h-5" /></Link>
              <Link href="https://youtube.com/@websitegan" className="hover:text-gray-400 transition-colors" title="YouTube"><Youtube className="w-5 h-5" /></Link>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6">{title}</h3>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-[10px] uppercase tracking-widest text-gray-500">
          <p>© {currentYear} floristindah. Hak cipta dilindungi undang-undang.</p>
          <div className="flex items-center space-x-4">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Amex</span>
            <span>Apple Pay</span>
            <span>Google Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
