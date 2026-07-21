"use client";

import { useState } from "react";
import { useDiceRoller } from "../../hooks/useDiceRoller";
import DiceButtons from "./DiceButtons";
import QuantityControl from "./QuantityControl";
import RollHistory from "./RollHistory";

export default function Rolling() {
  const { historico, rolar } = useDiceRoller();
  const [dadoCustomizado, setDadoCustomizado] = useState<number | null>(null);
  const [quantidade, setQuantidade] = useState(1);
  const [bonus, setBonus] = useState(0);

  return (
    <div className="flex flex-col items-center gap-6 py-6">
      <h1
        className="text-4xl text-center text-yellow-300"
        style={{ textShadow: "0 0 20px rgba(255, 180, 0, 0.6)" }}
      >
        Rolar Dados
      </h1>

      <DiceButtons
        dadoCustomizado={dadoCustomizado}
        onAdicionarDado={setDadoCustomizado}
        onGerarValorDado={(lados) => rolar(lados, quantidade, bonus)}
      />

      <QuantityControl
        quantidade={quantidade}
        setQuantidade={setQuantidade}
        bonus={bonus}
        setBonus={setBonus}
      />

      <div className="w-full max-w-2xl flex items-center gap-4">
        <div
          className="flex-1 h-px"
          style={{ background: "rgba(255, 160, 50, 0.3)" }}
        />
        <span className="text-yellow-500 text-xs tracking-widest uppercase">
          Histórico{" "}
        </span>
        <div
          className="flex-1 h-px"
          style={{ background: "rgba(255, 160, 50, 0.3)" }}
        />
      </div>

      <p className="text-yellow-600 text-xs tracking-wide -mt-6 -mb-6">
        Este histórico exibe apenas os últimos 9 resultados
      </p>

      <div className="w-full max-w-2xl">
        <RollHistory historico={historico} />
      </div>
    </div>
  );
}
