import React from 'react';
import Head from 'next/head';
import Header from '@/components/Header.js';
import Footer from '@/components/Footer.js';
import HeroSection from '@/components/HeroSection';


 function HomePage() {
  return (
    <div className="bg-[#2d358a] text-white min-h-screen relative overflow-x-hidden">
      <Head>
        <title>Practo-Clone-Assignment</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header />
      <HeroSection />
      <Footer />
    </div>
  );
}
export default HomePage