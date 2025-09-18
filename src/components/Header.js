import React, { useState } from "react";
import { Menu, X, Heart, Home, Camera, Calendar, Phone, DollarSign } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 shadow-sm border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-2 rounded-xl">
              <Heart className="h-6 w-6 text-white fill-current" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-rose-800">Sereníssima</h1>
              <p className="text-sm text-rose-600 font-medium">Eventos & Lazer</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="flex items-center space-x-2 text-rose-700 hover:text-rose-800 transition-colors duration-200"
            >
              <Home className="h-4 w-4" />
              <span>Início</span>
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="flex items-center space-x-2 text-rose-700 hover:text-rose-800 transition-colors duration-200"
            >
              <Camera className="h-4 w-4" />
              <span>Galeria</span>
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="flex items-center space-x-2 text-rose-700 hover:text-rose-800 transition-colors duration-200"
            >
              <DollarSign className="h-4 w-4" />
              <span>Preços</span>
            </button>
            <button
              onClick={() => scrollToSection("calendar")}
              className="flex items-center space-x-2 text-rose-700 hover:text-rose-800 transition-colors duration-200"
            >
              <Calendar className="h-4 w-4" />
              <span>Reservar</span>
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center space-x-2 bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-2 rounded-full hover:from-rose-600 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Phone className="h-4 w-4" />
              <span>Contato</span>
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-rose-700 hover:bg-rose-50 transition-colors duration-200"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-rose-100">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("home")}
                className="flex items-center space-x-3 text-rose-700 hover:text-rose-800 py-2 transition-colors duration-200"
              >
                <Home className="h-5 w-5" />
                <span>Início</span>
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="flex items-center space-x-3 text-rose-700 hover:text-rose-800 py-2 transition-colors duration-200"
              >
                <Camera className="h-5 w-5" />
                <span>Galeria</span>
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="flex items-center space-x-3 text-rose-700 hover:text-rose-800 py-2 transition-colors duration-200"
              >
                <DollarSign className="h-5 w-5" />
                <span>Preços</span>
              </button>
              <button
                onClick={() => scrollToSection("calendar")}
                className="flex items-center space-x-3 text-rose-700 hover:text-rose-800 py-2 transition-colors duration-200"
              >
                <Calendar className="h-5 w-5" />
                <span>Reservar</span>
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="flex items-center space-x-3 text-rose-700 hover:text-rose-800 py-2 transition-colors duration-200"
              >
                <Phone className="h-5 w-5" />
                <span>Contato</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
