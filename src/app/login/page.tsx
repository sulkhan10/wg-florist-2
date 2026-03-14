"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen flex bg-white font-sans">
      {/* Back Button */}
      <Link 
        href="/" 
        className="absolute top-8 left-8 z-50 flex items-center space-x-2 text-white md:text-black hover:opacity-70 transition-opacity bg-black/20 md:bg-transparent p-2 md:p-0 rounded-full"
      >
        <ArrowLeft size={20} />
        <span className="text-[10px] font-bold uppercase tracking-widest hidden md:block">Kembali ke Beranda</span>
      </Link>

      {/* Left: Beautiful Image (Split Screen) */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <Image 
          src="/images/auth-bg.png" 
          alt="Studio Florist" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute bottom-16 left-16 text-white max-w-md">
          <h2 className="text-5xl font-display font-bold mb-6">Momen Indah Dimulai dari Sini.</h2>
          <p className="text-lg opacity-80 leading-relaxed">Bergabunglah dengan komunitas pecinta bunga kami dan nikmati kemudahan memesan rangkaian bunga terbaik di Jakarta.</p>
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-24 bg-white">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-black mb-4">Masuk</h1>
            <p className="text-gray-500 font-sans">Selamat datang kembali! Silakan masuk ke akun Anda.</p>
          </div>

          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert('Login Berhasil!'); }}>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-3">Alamat Email</label>
              <div className="relative group">
                <input 
                  type="email" 
                  className="w-full border-b-2 border-gray-100 py-4 focus:outline-none focus:border-black transition-colors font-sans text-lg bg-transparent"
                  placeholder="anda@email.com"
                  required
                />
                <Mail className="absolute right-0 top-4 w-5 h-5 text-gray-300 group-focus-within:text-black transition-colors" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Kata Sandi</label>
                <Link href="#" className="text-[10px] font-bold uppercase tracking-widest text-accent hover:text-black transition-colors">Lupa Sandi?</Link>
              </div>
              <div className="relative group">
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="w-full border-b-2 border-gray-100 py-4 focus:outline-none focus:border-black transition-colors font-sans text-lg bg-transparent"
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-4 text-gray-300 hover:text-black transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center pt-2">
              <input type="checkbox" id="remember" className="w-4 h-4 border-gray-100 rounded focus:ring-black" />
              <label htmlFor="remember" className="ml-3 text-xs text-gray-500 font-sans cursor-pointer uppercase tracking-widest">Ingat saya</label>
            </div>

            <button 
              type="submit"
              className="w-full bg-black text-white py-6 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl flex items-center justify-center space-x-3 group"
            >
              <span>Masuk Sekarang</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowLeft size={16} className="rotate-180" />
              </motion.div>
            </button>
          </form>

          <div className="mt-16 pt-12 border-t border-gray-50 text-center">
            <p className="text-sm text-gray-400 mb-6 font-sans">Belum memiliki akun?</p>
            <Link 
              href="/register" 
              className="inline-block text-xs font-bold uppercase tracking-widest text-black border-b-2 border-black pb-1 hover:text-accent hover:border-accent transition-all"
            >
              Buat Akun Baru
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default LoginPage;
