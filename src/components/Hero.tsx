"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface HeroProps {
  backgroundImage: string;
}

const Hero = ({ backgroundImage }: HeroProps) => {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden">
      <Image
        src={backgroundImage}
        alt="Rangkaian bunga yang indah"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/5" />
      
      <div className="absolute bottom-16 left-6 md:bottom-20 md:left-24 max-w-lg text-white">
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl md:text-5xl font-display font-medium leading-[1.1] mb-8"
        >
          Florist Terbaik di Jakarta.
        </motion.h2>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link 
            href="/collections/flowers" 
            className="text-lg md:text-xl font-medium border-b-2 border-white pb-1 hover:opacity-80 transition-opacity"
          >
            Pesan Bunga Sekarang
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
