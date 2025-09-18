import React from "react";
import { DollarSign, Calendar, Percent, Info } from "lucide-react";
import { pricingData } from "../mock";

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <DollarSign className="h-8 w-8 text-rose-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-800">Preços</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Valores justos e transparentes para tornar seu evento realidade. 
            Descontos especiais para estadias mais longas!
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Weekdays */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-center mb-6">
              <Calendar className="h-12 w-12 text-rose-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Dias Úteis</h3>
              <p className="text-gray-600">Segunda a Sexta-feira</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-rose-100">
                <span className="text-gray-700">Diária</span>
                <span className="text-2xl font-bold text-rose-600">R$ {pricingData.weekdays.dailyRate}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-rose-100">
                <span className="text-gray-700">Taxa de Limpeza</span>
                <span className="text-xl font-semibold text-gray-800">R$ {pricingData.weekdays.cleaningFee}</span>
              </div>
              <div className="bg-white rounded-xl p-4 mt-4">
                <div className="flex items-center mb-2">
                  <Percent className="h-5 w-5 text-green-600 mr-2" />
                  <span className="font-semibold text-green-600">Desconto por dia adicional</span>
                </div>
                <p className="text-gray-600 text-sm">
                  R$ {pricingData.weekdays.discount} de desconto na diária para cada dia a mais
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white rounded-xl">
              <h4 className="font-bold text-gray-800 mb-2">Exemplo:</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• 1 dia: R$ {pricingData.weekdays.dailyRate + pricingData.weekdays.cleaningFee}</p>
                <p>• 2 dias: R$ {(pricingData.weekdays.dailyRate * 2) + pricingData.weekdays.cleaningFee - pricingData.weekdays.discount}</p>
              </div>
            </div>
          </div>

          {/* Weekends */}
          <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden">
            {/* Popular badge */}
            <div className="absolute top-6 right-6 bg-gradient-to-r from-rose-500 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold">
              MAIS PROCURADO
            </div>

            <div className="text-center mb-6">
              <Calendar className="h-12 w-12 text-pink-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Fins de Semana</h3>
              <p className="text-gray-600">Sábados e Domingos</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-pink-100">
                <span className="text-gray-700">Diária</span>
                <span className="text-2xl font-bold text-pink-600">R$ {pricingData.weekends.dailyRate}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-pink-100">
                <span className="text-gray-700">Taxa de Limpeza</span>
                <span className="text-xl font-semibold text-gray-800">R$ {pricingData.weekends.cleaningFee}</span>
              </div>
              <div className="bg-white rounded-xl p-4 mt-4">
                <div className="flex items-center mb-2">
                  <Percent className="h-5 w-5 text-green-600 mr-2" />
                  <span className="font-semibold text-green-600">Desconto por dia adicional</span>
                </div>
                <p className="text-gray-600 text-sm">
                  R$ {pricingData.weekends.discount} de desconto na diária para cada dia a mais
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white rounded-xl">
              <h4 className="font-bold text-gray-800 mb-2">Exemplo:</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• 1 dia: R$ {pricingData.weekends.dailyRate + pricingData.weekends.cleaningFee}</p>
                <p>• 2 dias: R$ {(pricingData.weekends.dailyRate * 2) + pricingData.weekends.cleaningFee - pricingData.weekends.discount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
          <div className="flex items-start space-x-3">
            <Info className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-blue-800 mb-2">Informações Importantes:</h4>
              <ul className="text-blue-700 text-sm space-y-2">
                <li>• Taxa de limpeza cobrada apenas uma vez por reserva</li>
                <li>• Descontos aplicados automaticamente para estadias de 2+ dias</li>
                <li>• Preços podem variar em datas especiais (feriados, ano novo, etc.)</li>
                <li>• Capacidade máxima de 40 pessoas</li>
                <li>• Reservas sujeitas à disponibilidade</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => document.getElementById("calendar").scrollIntoView({ behavior: "smooth" })}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Calcular Preço da Sua Reserva
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
