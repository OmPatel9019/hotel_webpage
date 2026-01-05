import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FoodTicker from './components/FoodTicker';
import AboutUs from './components/AboutUs';
import VideoSection from './components/VideoSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-orange-200 text-gray-900 bg-gray-50">
      <Header />
      <main>
        <Hero />
        <FoodTicker />
        <AboutUs />
        <VideoSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
