import React from "react";
import { ChevronDown, MapPin, Users, Sparkles } from "lucide-react";

const Hero = () => {
  const scrollToGallery = () => {
    const element = document.getElementById("gallery");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200">
        <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-rose-200 rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-pink-200 rounded-full opacity-40 animate-pulse delay-1000"></div>
      <div className="absolute bottom-32 left-20 w-12 h-12 bg-rose-300 rounded-full opacity-50 animate-pulse delay-500"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Logo Icon */}
        <div className="mb-8 flex justify-center">
          <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-4 rounded-2xl shadow-xl">
            <div className="relative">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                <div className="text-rose-600 font-bold text-2xl">S</div>
              </div>
              <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-yellow-400 fill-current" />
            </div>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-800 mb-4">
          <span className="text-rose-600">Sereníssima</span>
        </h1>
        
        <div className="mb-8">
          <div className="inline-block bg-gray-800 text-white px-6 py-3 rounded-full text-lg font-semibold tracking-wider">
            EVENTOS & LAZER
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
          O lugar perfeito para seus momentos especiais. Chácara completa com piscina, 
          cozinha gourmet e toda estrutura para eventos inesquecíveis.
        </p>

        {/* Key Features */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
            <Users className="h-5 w-5 text-rose-600" />
            <span className="text-gray-700 font-medium">Até 40 pessoas</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
            <MapPin className="h-5 w-5 text-rose-600" />
            <span className="text-gray-700 font-medium">São João da Boa Vista</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={() => document.getElementById("calendar").scrollIntoView({ behavior: "smooth" })}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Fazer Reserva
          </button>
          <button
            onClick={scrollToGallery}
            className="border-2 border-rose-500 text-rose-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Ver Fotos
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="animate-bounce">
          <button
            onClick={scrollToGallery}
            className="text-rose-600 hover:text-rose-700 transition-colors duration-200"
          >
            <ChevronDown className="h-8 w-8 mx-auto" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
