"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const InstagramFeed = () => {
  const images = [
    "/images/instagram1.png",
    "/images/instagram2.png",
    "/images/instagram3.png",
    "/images/instagram4.png",
  ];

  return (
    <section className="py-20 bg-[#FBF9F9]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-black mb-4">Follow us @websitegan</h2>
          <div className="w-12 h-[2px] bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="aspect-square relative overflow-hidden bg-gray-200 group cursor-pointer"
            >
              <Image 
                src={src} 
                alt={`Instagram feed ${index + 1}`} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                 <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.28.058-2.152.26-2.917.557-.792.306-1.463.716-2.135 1.388-.672.672-1.082 1.343-1.388 2.135-.296.764-.499 1.636-.557 2.917-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.058 1.28.26 2.152.557 2.917.306.792.716 1.463 1.388 2.135.672.672 1.343 1.082 2.135 1.388.764.296 1.636.499 2.917.557 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.28-.058 2.152-.26 2.917-.557.792-.306 1.463-.716 2.135-1.388.672-.672 1.082-1.343 1.388-2.135.296-.764.499-1.636.557-2.917.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.058-1.28-.26-2.152-.557-2.917-.306-.792-.716-1.463-1.388-2.135-.672-.672-1.343-1.082-2.135-1.388-.764-.296-1.636-.499-2.917-.557-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
