import React, { useState } from "react";
import { Calendar as CalendarIcon, Calculator, CheckCircle, AlertCircle } from "lucide-react";
import { Calendar as ShadcnCalendar } from "./ui/calendar";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { occupiedDates, calculatePrice } from "../mock";

const CalendarComponent = () => {
  const [selectedDates, setSelectedDates] = useState({
    from: null,
    to: null
  });
  const [priceCalculation, setPriceCalculation] = useState(null);

  const handleDateSelect = (date) => {
    if (date?.from && date?.to) {
      setSelectedDates(date);
      const calculation = calculatePrice(date.from, date.to);
      setPriceCalculation(calculation);
    } else if (date?.from) {
      setSelectedDates({ from: date.from, to: date.from });
      const calculation = calculatePrice(date.from, date.from);
      setPriceCalculation(calculation);
    } else {
      setSelectedDates({ from: null, to: null });
      setPriceCalculation(null);
    }
  };

  const isDateOccupied = (date) => {
    return occupiedDates.some(occupiedDate => 
      date.toDateString() === occupiedDate.toDateString()
    );
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const handleReservation = () => {
    if (selectedDates.from && selectedDates.to && priceCalculation) {
      alert(`Reserva solicitada para ${formatDate(selectedDates.from)} até ${formatDate(selectedDates.to)}. Total: R$ ${priceCalculation.totalPrice}. Entre em contato pelo Instagram para confirmar!`);
    }
  };

  return (
    <section id="calendar" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <CalendarIcon className="h-8 w-8 text-rose-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-800">Faça sua Reserva</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Selecione as datas desejadas no calendário abaixo e veja o preço calculado automaticamente.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calendar */}
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CalendarIcon className="h-5 w-5 text-rose-600" />
                <span>Selecionar Datas</span>
              </CardTitle>
              <CardDescription>
                Escolha o período que deseja alugar a chácara
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <ShadcnCalendar
                  mode="range"
                  selected={selectedDates}
                  onSelect={handleDateSelect}
                  disabled={(date) => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    return date < today || isDateOccupied(date);
                  }}
                  className="rounded-md border shadow-sm"
                />
              </div>

              {/* Legend */}
              <div className="mt-6 flex flex-wrap gap-4 justify-center">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-rose-600 rounded"></div>
                  <span className="text-sm text-gray-600">Selecionado</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-gray-300 rounded"></div>
                  <span className="text-sm text-gray-600">Ocupado</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-rose-100 rounded border border-rose-300"></div>
                  <span className="text-sm text-gray-600">Hoje</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Price Calculator */}
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="h-5 w-5 text-rose-600" />
                <span>Cálculo do Preço</span>
              </CardTitle>
              <CardDescription>
                Veja o valor total da sua reserva
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedDates.from && selectedDates.to && priceCalculation ? (
                <div className="space-y-6">
                  {/* Selected Period */}
                  <div className="bg-rose-50 rounded-xl p-4">
                    <h4 className="font-semibold text-rose-800 mb-2">Período Selecionado</h4>
                    <p className="text-rose-700">
                      {formatDate(selectedDates.from)} até {formatDate(selectedDates.to)}
                    </p>
                    <p className="text-sm text-rose-600 mt-1">
                      {priceCalculation.details.totalDays} dia(s)
                    </p>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800">Detalhamento:</h4>
                    
                    {priceCalculation.details.weekdays > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">
                          {priceCalculation.details.weekdays} dia(s) útil(eis) × R$ {priceCalculation.details.weekdayRate}
                        </span>
                        <span className="font-semibold">
                          R$ {priceCalculation.details.weekdays * priceCalculation.details.weekdayRate}
                        </span>
                      </div>
                    )}

                    {priceCalculation.details.weekends > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">
                          {priceCalculation.details.weekends} fim(ns) de semana × R$ {priceCalculation.details.weekendRate}
                        </span>
                        <span className="font-semibold">
                          R$ {priceCalculation.details.weekends * priceCalculation.details.weekendRate}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Taxa de limpeza</span>
                      <span className="font-semibold">R$ {priceCalculation.details.cleaningFee}</span>
                    </div>

                    {priceCalculation.details.discount > 0 && (
                      <div className="flex justify-between items-center text-green-600">
                        <span>Desconto por dias adicionais</span>
                        <span className="font-semibold">- R$ {priceCalculation.details.discount}</span>
                      </div>
                    )}

                    <hr className="border-gray-200" />

                    <div className="flex justify-between items-center text-xl font-bold text-rose-600">
                      <span>Total</span>
                      <span>R$ {priceCalculation.totalPrice}</span>
                    </div>
                  </div>

                  {/* Reservation Button */}
                  <Button
                    onClick={handleReservation}
                    className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Solicitar Reserva
                  </Button>

                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-blue-700">
                        <p className="font-semibold mb-1">Como confirmar sua reserva:</p>
                        <p>Após solicitar, entre em contato pelo Instagram @serenissimaeventoselazer ou @dani.fcslove para finalizar o agendamento.</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <CalendarIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-600 mb-2">
                    Selecione as datas no calendário
                  </h4>
                  <p className="text-gray-500">
                    Escolha o período desejado para ver o preço calculado automaticamente
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Occupied Dates Info */}
        <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Próximas Datas Ocupadas:</h3>
          <div className="flex flex-wrap gap-2">
            {occupiedDates.slice(0, 6).map((date, index) => (
              <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-700">
                {formatDate(date)}
              </Badge>
            ))}
            {occupiedDates.length > 6 && (
              <Badge variant="outline" className="border-gray-300 text-gray-600">
                +{occupiedDates.length - 6} mais
              </Badge>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CalendarComponent;
