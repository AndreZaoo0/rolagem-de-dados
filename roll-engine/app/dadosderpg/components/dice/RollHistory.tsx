import type { Historico } from "../../types/dice";
import HistoryItens from "./HistoryItens";

type Props = {
  historico: Historico[];
};

export default function RollHistory({ historico }: Props) {
  return (
    <div className="max-w-xl mx-auto mt-8 border-2 border-amber-400 rounded-lg p-4">
      <h2 className="text-xl text-center mb-4">Histórico</h2>
      <p className="text-center">
        Este histórico exibe apenas os ultimos 10 resultados
      </p>

      <div className="max-h-72 overflow-y-auto space-y-3 pr-2 rounded">
        {historico.map((item) => {
          return <HistoryItens key={item.id} item={item} />;
        })}

        {historico.length === 0 && (
          <p className="text-center">Nenhuma rolagem ainda.</p>
        )}
      </div>
    </div>
  );
}
