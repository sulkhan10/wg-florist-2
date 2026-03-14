"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const ProductAccordions = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const sections = [
    {
      title: "Deskripsi",
      content: "Abadi, elegan, dan halus, Set Hadiah Pure Grace adalah ansambel bunga putih yang menakjubkan yang dirancang untuk memberikan kesan abadi. Menampilkan campuran mewah gading dan mawar premium putih, krisan, anyelir, dan berry ivy, buket anggun ini mewujudkan kemurnian dan sofistikasi."
    },
    {
      title: "Opsi Pengiriman & Pengambilan",
      content: "Kami menawarkan pengiriman hari yang sama di seluruh Jakarta untuk pesanan sebelum jam 1 siang. Anda juga dapat mengambil pesanan Anda di studio kami di Jakarta Selatan antara jam 10 pagi dan 5 sore."
    },
    {
      title: "Tips Agar Bunga Tahan Lama",
      content: "Potong batang pada sudut 45 derajat, ganti air setiap hari, dan jauhkan dari sinar matahari langsung atau aliran udara AC. Pangkas dedaunan yang berada di bawah garis air untuk mencegah pertumbuhan bakteri."
    }
  ];

  return (
    <section className="py-12 bg-white max-w-4xl mx-auto px-4">
      <div className="divide-y divide-gray-100">
        {sections.map((section, index) => (
          <div key={index} className="py-6">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between text-left group"
            >
              <h3 className={`text-sm font-bold uppercase tracking-widest transition-colors ${openIndex === index ? 'text-black' : 'text-gray-400 group-hover:text-black'}`}>
                {section.title}
              </h3>
              <ChevronDown 
                size={18} 
                className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
              />
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="pt-6 text-sm text-gray-500 font-sans leading-relaxed">
                    {section.content}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductAccordions;
