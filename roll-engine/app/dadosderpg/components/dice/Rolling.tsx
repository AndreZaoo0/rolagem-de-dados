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
    <div>
      <h1 className="text-4xl font-bold text-center text-yellow-500">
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

      <RollHistory historico={historico} />
    </div>
  );
}
