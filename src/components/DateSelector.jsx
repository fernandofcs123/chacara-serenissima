import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css"; // estilos base do DayPicker
import "./datepicker-custom.css"; // estilos customizados (ver abaixo)

export default function DateSelector({ occupiedDates = [] }) {
  // range será { from: Date, to: Date } ou undefined
  const [range, setRange] = useState(undefined);

  // occupiedDates: array de Date (ex: [new Date(2025,9,10), ...])
  return (
    <div className="card-calendar p-6 rounded-xl shadow-sm bg-white">
      <div className="header mb-4 flex items-start gap-3">
        <div className="icon p-2 rounded bg-pink-50">
          {/* ícone simples (troque por svg se quiser) */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M7 11h10M7 15h6" stroke="#e11d48" strokeWidth="1.5" strokeLinecap="round"/>
            <rect x="3" y="4" width="18" height="16" rx="2" stroke="#e11d48" strokeWidth="1.2"/>
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Selecionar Datas</h3>
          <p className="text-sm text-gray-500">Escolha o período que deseja alugar a chácara</p>
        </div>
      </div>

      <div className="daypicker-wrapper mx-auto">
        <DayPicker
          mode="range"
          selected={range}
          onSelect={setRange}
          disabled={occupiedDates}
          // Define classes para os modificadores (mapeia nomes para classes CSS)
          modifiersClassNames={{
            selected: "rdp-selected",
            today: "rdp-today",
            disabled: "rdp-occupied",
            range_start: "rdp-range-start",
            range_end: "rdp-range-end",
            range_middle: "rdp-range",
          }}
        />
      </div>

      <div className="legend mt-6 flex gap-6 items-center text-sm">
        <div className="flex items-center gap-2">
          <span className="legend-box selected-box" /> Selecionado
        </div>
        <div className="flex items-center gap-2">
          <span className="legend-box occupied-box" /> Ocupado
        </div>
        <div className="flex items-center gap-2">
          <span className="legend-box today-box" /> Hoje
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-700">
        {range && range.from ? (
          <div>
            Selecionado: <b>{range.from.toLocaleDateString()}</b>
            {range.to ? <> — <b>{range.to.toLocaleDateString()}</b></> : " (escolha o fim do período)"}
          </div>
        ) : (
          <div>Nenhuma data selecionada</div>
        )}
      </div>
    </div>
  );
}
