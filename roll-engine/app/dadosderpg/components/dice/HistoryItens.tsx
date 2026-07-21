import { useState } from "react";
import type { Historico } from "../../types/dice";

type Props = {
  item: Historico;
};

export default function HistoryItens({ item }: Props) {
  const [expandir, setExpandir] = useState(false);
  const numerosVisiveis = expandir ? item.rolls : item.rolls.slice(0, 9);

  return (
    <div
      className="p-4 rounded-xl text-white mb-3"
      style={{
        background: "rgba(60, 15, 0, 0.5)",
        backdropFilter: "blur(14px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 12px rgba(180,80,0,0.15)",
      }}
    >
      {/* Cabeçalho */}
      <div className="flex justify-between items-center mb-3 text-sm">
        <div className="flex gap-2 text-white hover:text-black text-xs uppercase tracking-wide">
          <span>🎲 D{item.dado}</span>
          <span>{item.bonus >= 0 ? `+${item.bonus}` : item.bonus} bônus</span>
        </div>
        <p
          className="text-3xl font-bold text-yellow-400 hover:bg-amber-300 hover:text-black"
          style={{ textShadow: "0 0 10px rgba(255,180,0,0.5)" }}
        >
          {item.valor}
        </p>
        <span className="text-xs text-yellow-500">{item.horario}</span>
      </div>

      {/* Rolls */}
      <p className="break-all text-sm text-white">
        [ {numerosVisiveis.join(", ")}
        {item.rolls.length > 9 && !expandir && ", ..."} ]
      </p>

      {item.rolls.length > 9 && (
        <button
          onClick={() => setExpandir(!expandir)}
          className="mt-2 text-xs text-yellow-300 hover:text-white"
          style={{ background: "none", border: "none", padding: 0 }}
        >
          {expandir
            ? "▲ Mostrar menos"
            : `▼ Ver todas as ${item.rolls.length} rolagens`}
        </button>
      )}
    </div>
  );
}
