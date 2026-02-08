import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Profile } from '../components/Profile';
import { Events } from '../components/Events';
import { Donation } from '../components/Donation';
import { Footer } from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Profile />
      <Events />
      <Donation />
      <Footer />
    </div>
  );
};

export default Home;
