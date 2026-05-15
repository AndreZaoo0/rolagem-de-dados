"use client";

import { useState } from "react";
import { useDiceRoller } from "../../hooks/UseDiceRoller";
import DiceButtons from "./DiceButtons";
import QuantityControl from "./QuantityControl";
import RollHistory from "./RollHistory";

export default function Rolling() {
  const { historico, rolar } = useDiceRoller();
  const [dadoCustomizado, setDadoCustomizado] = useState<number | null>(null);
  const [quantidade, setQuantidade] = useState(1);

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-yellow-500">
        Rolar Dados
      </h1>

      <DiceButtons
        dadoCustomizado={dadoCustomizado}
        onAdicionarDado={setDadoCustomizado}
        onGerarValorDado={(lados) => rolar(lados, quantidade)}
      />

      <QuantityControl quantidade={quantidade} setQuantidade={setQuantidade} />

      <RollHistory historico={historico} />
    </div>
  );
}
