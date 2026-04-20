import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="container">
        <Navbar />
      </div>
      <Hero />
      <div className="container">
        <About />
        <Services />
        <Work />
      </div>
      <Contact />
      <Footer />
    </>
  );
}

export default App;
