import React from "react";
import { Heart, Users, Sparkles, MapPin, Calendar, Star } from "lucide-react";
import { chacaraInfo } from "../mock";

const About = () => {
  const features = [
    {
      icon: Users,
      title: "Capacidade para 40 pessoas",
      description: "Espaço amplo e confortável para seus convidados"
    },
    {
      icon: Sparkles,
      title: "Estrutura Completa",
      description: "Piscina, cozinha gourmet, salão e área de festa"
    },
    {
      icon: Heart,
      title: "Ambiente Acolhedor",
      description: "Decoração elegante e atmosfera perfeita para celebrar"
    },
    {
      icon: MapPin,
      title: "Localização Privilegiada",
      description: "São João da Boa Vista - SP, fácil acesso"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Heart className="h-8 w-8 text-rose-600 mr-3 fill-current" />
            <h2 className="text-4xl font-bold text-gray-800">Por que escolher a Sereníssima?</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mais do que um espaço para eventos, oferecemos experiências inesquecíveis 
            em um ambiente único e acolhedor.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="bg-gradient-to-br from-rose-500 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Event Types */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Calendar className="h-6 w-6 text-rose-600 mr-2" />
              <h3 className="text-2xl font-bold text-gray-800">Tipos de Eventos</h3>
            </div>
            <p className="text-gray-600">Atendemos diversos tipos de celebrações</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {chacaraInfo.events.map((event, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-4 text-center hover:from-rose-100 hover:to-pink-100 transition-all duration-300 group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-rose-500 to-pink-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                  <Star className="h-6 w-6 text-white fill-current" />
                </div>
                <p className="text-sm font-semibold text-gray-700 group-hover:text-rose-700 transition-colors duration-300">
                  {event}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Pronto para criar memórias inesquecíveis?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            A Chácara Sereníssima é o lugar perfeito para celebrar seus momentos especiais. 
            Entre em contato conosco e reserve já sua data!
          </p>
          <button
            onClick={() => document.getElementById("calendar").scrollIntoView({ behavior: "smooth" })}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Verificar Disponibilidade
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
