"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';

const RegisterPage = () => {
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
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-16 left-16 text-white max-w-md">
          <h2 className="text-5xl font-display font-bold mb-6">Mulai Cerita Anda.</h2>
          <p className="text-lg opacity-80 leading-relaxed">Nikmati akses eksklusif ke koleksi musiman, diskon khusus member, dan layanan personalisasi rangkaian bunga.</p>
        </div>
      </div>

      {/* Right: Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-24 bg-white">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-black mb-4">Daftar Akun</h1>
            <p className="text-gray-500 font-sans">Bergabunglah dengan Florist Indah hari ini.</p>
          </div>

          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert('Pendaftaran Berhasil!'); }}>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-3">Nama Lengkap</label>
              <div className="relative group">
                <input 
                  type="text" 
                  className="w-full border-b-2 border-gray-100 py-4 focus:outline-none focus:border-black transition-colors font-sans text-lg bg-transparent"
                  placeholder="Nama Lengkap Anda"
                  required
                />
                <User className="absolute right-0 top-4 w-5 h-5 text-gray-300 group-focus-within:text-black transition-colors" />
              </div>
            </div>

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
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-3">Kata Sandi</label>
              <div className="relative group">
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="w-full border-b-2 border-gray-100 py-4 focus:outline-none focus:border-black transition-colors font-sans text-lg bg-transparent"
                  placeholder="Minimal 8 karakter"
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

            <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-relaxed">
              Dengan mendaftar, Anda menyetujui <Link href="/policies/terms-of-service" className="text-black hover:underline">Syarat & Ketentuan</Link> serta <Link href="/policies/privacy-policy" className="text-black hover:underline">Kebijakan Privasi</Link> kami.
            </p>

            <button 
              type="submit"
              className="w-full bg-black text-white py-6 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl flex items-center justify-center space-x-3 group"
            >
              <span>Daftar Akun</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowLeft size={16} className="rotate-180" />
              </motion.div>
            </button>
          </form>

          <div className="mt-16 pt-12 border-t border-gray-50 text-center">
            <p className="text-sm text-gray-400 mb-6 font-sans">Sudah memiliki akun?</p>
            <Link 
              href="/login" 
              className="inline-block text-xs font-bold uppercase tracking-widest text-black border-b-2 border-black pb-1 hover:text-accent hover:border-accent transition-all"
            >
              Masuk ke Akun
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default RegisterPage;
