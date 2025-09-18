import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Gallery from "../components/Gallery";
import Pricing from "../components/Pricing";
import Calendar from "../components/Calendar";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <Header />
      <Hero />
      <Gallery />
      <About />
      <Pricing />
      <Calendar />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;