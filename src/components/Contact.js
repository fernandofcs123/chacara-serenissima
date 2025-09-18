import React from "react";
import { Instagram, MapPin, Users, Phone, Mail, Clock } from "lucide-react";
import { chacaraInfo } from "../mock";

const Contact = () => {
  const openInstagram = (username) => {
    window.open(`https://instagram.com/${username.replace('@', '')}`, '_blank');
  };

  const openMaps = () => {
    const address = encodeURIComponent(chacaraInfo.address);
    window.open(`https://maps.google.com/?q=${address}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Phone className="h-8 w-8 text-rose-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-800">Entre em Contato</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos prontos para tornar seu evento inesquecível! Entre em contato 
            conosco pelas nossas redes sociais.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Instagram Contacts */}
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Instagram className="h-6 w-6 text-rose-600 mr-3" />
                Nossos Instagrams
              </h3>
              
              <div className="space-y-4">
                <div
                  onClick={() => openInstagram(chacaraInfo.contacts.chacara)}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group hover:-translate-y-1"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-3 rounded-full">
                      <Instagram className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 group-hover:text-rose-600 transition-colors">
                        Chácara Sereníssima
                      </h4>
                      <p className="text-rose-600 font-semibold">{chacaraInfo.contacts.chacara}</p>
                      <p className="text-gray-600 text-sm">Fotos e informações da chácara</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openInstagram(chacaraInfo.contacts.daniela)}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group hover:-translate-y-1"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-3 rounded-full">
                      <Instagram className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 group-hover:text-rose-600 transition-colors">
                        Daniela
                      </h4>
                      <p className="text-rose-600 font-semibold">{chacaraInfo.contacts.daniela}</p>
                      <p className="text-gray-600 text-sm">Atendimento e reservas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <MapPin className="h-6 w-6 text-blue-600 mr-3" />
                Localização
              </h3>
              
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">{chacaraInfo.address}</p>
                <button
                  onClick={openMaps}
                  className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-colors duration-300 font-semibold shadow-md hover:shadow-lg"
                >
                  Abrir no Google Maps
                </button>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="space-y-8">
            {/* Capacity and Info */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Users className="h-6 w-6 text-green-600 mr-3" />
                Informações Gerais
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Capacidade</h4>
                    <p className="text-gray-600">Até {chacaraInfo.capacity} pessoas</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Horário de Atendimento</h4>
                    <p className="text-gray-600">
                      Segunda a Domingo<br />
                      8h às 22h (pelo Instagram)
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Resposta Rápida</h4>
                    <p className="text-gray-600">
                      Respondemos em até 2 horas<br />
                      durante o horário comercial
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-3xl p-8 shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-4">Pronto para reservar?</h3>
              <p className="mb-6 text-rose-100">
                Entre em contato conosco agora mesmo e garante já sua data especial!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => openInstagram(chacaraInfo.contacts.chacara)}
                  className="bg-white text-rose-600 px-6 py-3 rounded-full font-semibold hover:bg-rose-50 transition-colors duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                >
                  <Instagram className="h-5 w-5" />
                  <span>Chácara</span>
                </button>
                <button
                  onClick={() => openInstagram(chacaraInfo.contacts.daniela)}
                  className="bg-white text-rose-600 px-6 py-3 rounded-full font-semibold hover:bg-rose-50 transition-colors duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                >
                  <Instagram className="h-5 w-5" />
                  <span>Daniela</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Por que escolher a Sereníssima?</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-8 w-8 text-rose-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Atendimento Personalizado</h4>
                <p className="text-gray-600 text-sm">Cuidamos de cada detalhe do seu evento</p>
              </div>
              <div>
                <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-8 w-8 text-rose-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Localização Privilegiada</h4>
                <p className="text-gray-600 text-sm">Fácil acesso em São João da Boa Vista</p>
              </div>
              <div>
                <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-8 w-8 text-rose-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Flexibilidade</h4>
                <p className="text-gray-600 text-sm">Horários e pacotes adaptados às suas necessidades</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;