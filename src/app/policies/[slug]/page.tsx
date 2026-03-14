"use client";

import AnnouncementBar from '@/components/AnnouncementBar';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { useParams } from 'next/navigation';

const PolicyPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  const title = slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return (
    <main className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-black tracking-tight mb-12">
            {title}
          </h1>

          <div className="prose prose-sm max-w-none text-gray-500 leading-relaxed space-y-6 font-sans">
            <p className="text-xs uppercase font-bold tracking-widest text-gray-400">Last Updated: March 2026</p>
            <p>
              Please read our {title} carefully to understand our practices regarding your information and how we will treat it.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h2 className="text-lg font-bold text-black pt-4">1. Overview</h2>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <h2 className="text-lg font-bold text-black pt-4">2. Your Rights</h2>
            <p>
              At floristindah, we value your trust. We are committed to protecting your privacy and ensuring a safe shopping experience.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default PolicyPage;
