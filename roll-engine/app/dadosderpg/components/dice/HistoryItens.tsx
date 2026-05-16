import { useState } from "react";
import type { Historico } from "../../types/dice";

type Props = {
  item: Historico;
};

export default function HistoryItens({ item }: Props) {
  const [expandir, setExpandir] = useState(false);
  const numerosVisiveis = expandir ? item.rolls : item.rolls.slice(0, 9);

  return (
    <div className="bg-zinc-800 p-3 rounded text-white">
      {/* Cabeçalho — Dado | Total | Bónus */}
      <div className="flex justify-between items-center mb-3 text-sm text-white">
        <div className="flex flex-col gap-1">
          <span>🎲 D{item.dado}</span>
          <span>{item.bonus >= 0 ? `+${item.bonus}` : item.bonus} bónus</span>
        </div>
        <p className="text-4xl font-bold text-white">Total: {item.valor}</p>
        <span className="text-xs text-zinc-400">{item.horario}</span>
      </div>

      {/* Linha de resumo */}
      <p className="text-center text-xs text-zinc-400 mb-2">
        Foi rolado {item.quantidade} dado{item.quantidade > 1 ? "s" : ""} D
        {item.dado}
      </p>

      {/* Rolls individuais */}
      <p className="break-all text-sm">
        [ {numerosVisiveis.join(", ")}
        {item.rolls.length > 9 && !expandir && ", ..."} ]
      </p>

      {item.rolls.length > 9 && (
        <button
          onClick={() => setExpandir(!expandir)}
          className="mt-2 text-sm text-blue-400 hover:text-blue-300"
        >
          {expandir ? "▲" : "▼"}
        </button>
      )}
    </div>
  );
}
