

import React from 'react';
import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Solutions from "../components/Solutions";
import Testimonials from "../components/Testimonials";
import Partners from "../components/Partners";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import ScrollToTopButton from '../components/ScrollToTopButton';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Partners />
        <Features />
        <Solutions />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default HomePage;