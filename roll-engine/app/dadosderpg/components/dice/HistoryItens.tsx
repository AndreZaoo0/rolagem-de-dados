import { useState } from "react";
import type { Historico } from "../../types/dice";

type Props = {
  item: Historico;
};

export default function HistoryItens({ item }: Props) {
  const [expandir, setExpandir] = useState(false);

  const numerosVisiveis = expandir ? item.rolls : item.rolls.slice(0, 9);
  return (
    <div key={item.id} className="bg-zinc-800 p-3 rounded text-white">
      <p className="text-3xl font-bold rounded px-3 py-3 mb-3 text-center">
        Total: {item.valor}
      </p>
      <p className="break-all">
        [ {numerosVisiveis.join(", ")}
        {item.rolls.length > 5 && !expandir && ", ..."} ]
      </p>

      {item.rolls.length > 5 && (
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
