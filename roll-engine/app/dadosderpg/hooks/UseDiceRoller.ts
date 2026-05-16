import { useState, useCallback } from "react";
import type { Historico } from "../types/dice";

export function useDiceRoller() {
  const [historico, setHistorico] = useState<Historico[]>([]);

  const rolar = useCallback(
    (dado: number, quantidade: number = 1, bonus: number = 0) => {
      if (!Number.isFinite(dado) || dado <= 0) return;

      const quant = Math.max(1, Math.min(99, Math.floor(quantidade)));

      const rolls = Array.from(
        { length: quant },
        () => Math.floor(Math.random() * dado) + 1,
      );

      const total = rolls.reduce((acc, roll) => acc + roll, 0) + bonus;

      setHistorico((prev) =>
        [
          {
            id: Date.now(),
            valor: total,
            rolls,
            dado,
            quantidade,
            bonus,
            horario: new Date().toLocaleTimeString("pt-BR"),
          },
          ...prev,
        ].slice(0, 9),
      );
    },
    [],
  );

  return { historico, rolar };
}
