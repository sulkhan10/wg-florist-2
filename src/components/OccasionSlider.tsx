"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { occasions } from '@/lib/data';

const OccasionSlider = () => {
  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col mb-10">
          <h2 className="text-sm font-bold uppercase tracking-widest text-black mb-2">Cari Berdasarkan Momen</h2>
          <div className="w-12 h-[2px] bg-accent"></div>
        </div>

        <div className="relative">
          <div className="flex overflow-x-auto pb-4 hide-scrollbar -mx-4 px-4 space-x-4 md:space-x-8">
            {occasions.map((occasion) => (
              <motion.div
                key={occasion.id}
                whileHover={{ y: -5 }}
                className="flex-shrink-0 w-[140px] md:w-[200px]"
              >
                <Link href={`/collections/${occasion.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden bg-gray-100 mb-4 rounded-sm">
                    <Image
                      src={occasion.image}
                      alt={occasion.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="text-xs md:text-sm font-bold uppercase tracking-widest text-black text-center group-hover:text-gray-500 transition-colors">
                    {occasion.name}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default OccasionSlider;
