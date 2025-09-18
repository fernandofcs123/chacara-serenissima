import React from "react";
import { Heart, Instagram, MapPin, Phone } from "lucide-react";
import { chacaraInfo } from "../mock";

const Footer = () => {
  const openInstagram = (username) => {
    window.open(`https://instagram.com/${username.replace('@', '')}`, '_blank');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-3 rounded-xl">
                <Heart className="h-8 w-8 text-white fill-current" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white">Sereníssima</h3>
                <p className="text-rose-300 font-medium">Eventos & Lazer</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              A Chácara Sereníssima é o lugar perfeito para seus eventos especiais. 
              Com estrutura completa e atendimento personalizado, tornamos seus 
              momentos inesquecíveis.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => openInstagram(chacaraInfo.contacts.chacara)}
                className="bg-gradient-to-r from-pink-500 to-purple-600 p-3 rounded-full hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110"
              >
                <Instagram className="h-6 w-6 text-white" />
              </button>
              <button
                onClick={() => openInstagram(chacaraInfo.contacts.daniela)}
                className="bg-gradient-to-r from-rose-500 to-pink-600 p-3 rounded-full hover:from-rose-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-110"
              >
                <Instagram className="h-6 w-6 text-white" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-300 hover:text-rose-300 transition-colors duration-200"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-300 hover:text-rose-300 transition-colors duration-200"
                >
                  Galeria
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-300 hover:text-rose-300 transition-colors duration-200"
                >
                  Preços
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-300 hover:text-rose-300 transition-colors duration-200"
                >
                  Reservar
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-300 hover:text-rose-300 transition-colors duration-200"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-rose-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    R. Eugenia Rosa de Lima 87<br />
                    Parque dos Resedás<br />
                    São João da Boa Vista - SP<br />
                    13877-061
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Instagram className="h-5 w-5 text-rose-400" />
                <div>
                  <p className="text-gray-300 text-sm">
                    {chacaraInfo.contacts.chacara}
                  </p>
                  <p className="text-gray-300 text-sm">
                    {chacaraInfo.contacts.daniela}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-rose-400" />
                <p className="text-gray-300 text-sm">
                  Atendimento via Instagram<br />
                  Segunda a Domingo, 8h às 22h
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 Chácara Sereníssima. Todos os direitos reservados.
          </div>
          
          <div className="flex items-center space-x-6">
            <button
              onClick={scrollToTop}
              className="text-gray-400 hover:text-rose-300 transition-colors duration-200 text-sm"
            >
              Voltar ao topo
            </button>
            <div className="text-gray-500 text-sm">
              Desenvolvido com <Heart className="h-4 w-4 text-rose-500 inline fill-current" /> para eventos especiais
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
