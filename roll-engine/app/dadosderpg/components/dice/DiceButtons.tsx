import type { Lado } from "../../types/dice";
import CustomDiceButton from "./CustomDiceButton";

const dLados: Lado[] = [
  { valor: 4, symbol: 4 },
  { valor: 6, symbol: 6 },
  { valor: 8, symbol: 8 },
  { valor: 10, symbol: 10 },
  { valor: 12, symbol: 12 },
  { valor: 20, symbol: 20 },
  { valor: 100, symbol: 100 },
];

type Props = {
  dadoCustomizado: number | null;
  onAdicionarDado: (valor: number) => void;
  onGerarValorDado: (dado: number, quantidade?: number) => void;
};

export default function DiceButtons({
  dadoCustomizado,
  onAdicionarDado,
  onGerarValorDado,
}: Props) {
  return (
    <div className="flex gap-2 justify-center items-center mt-4 flex-wrap">
      <h2 className="flex gap-2 justify-center items-center mt-4 flex-wrap text-orange-500">
        {dLados.map((lados, index) => (
          <button
            key={`${lados.valor}-${index}`}
            onClick={() => onGerarValorDado(lados.valor)}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            D{lados.symbol}
          </button>
        ))}
        {dadoCustomizado && (
          <button
            onClick={() => onGerarValorDado(dadoCustomizado)}
            className="bg-violet-600 hover:bg-violet-700 text-white font-bold py-2 px-4 rounded"
          >
            D{dadoCustomizado}
          </button>
        )}
        <CustomDiceButton
          onAdicionarDado={onAdicionarDado}
          dadoCustomizado={dadoCustomizado}
        />
      </h2>
    </div>
  );
}
