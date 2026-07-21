import { useState } from "react";

type Props = {
  onAdicionarDado: (valor: number) => void;
  dadoCustomizado: number | null;
};

export default function CustomDiceButton({
  onAdicionarDado,
  dadoCustomizado,
}: Props) {
  const [mostrarInput, setMostrarInput] = useState(false);
  const [valorInput, setValorInput] = useState("");

  function abrirEdicao() {
    const editar = window.confirm(
      "Infelizmente você só pode adicionar um dado por vez.\n\nDeseja reeditar o seu?",
    );

    if (editar) {
      setMostrarInput(true);
    }
  }

  function salvarDado() {
    const numero = Number(valorInput);

    if (!Number.isFinite(numero) || numero < 1 || numero > 99) {
      alert("Digite um valor válido entre 1 e 99.");
      return;
    }

    onAdicionarDado(numero);

    setValorInput("");
    setMostrarInput(false);
  }

  return (
    <div className="flex items-center gap-2">
      {/* BOTÃO D+ */}
      <button
        onClick={() => {
          if (dadoCustomizado) {
            abrirEdicao();
          } else {
            setMostrarInput(true);
          }
        }}
        className="bg-red-800 hover:bg-red-800 text-white hover:text-black py-2 px-4 rounded"
      >
        D+
      </button>

      {/* INPUT */}
      {mostrarInput && (
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={99}
            placeholder="1-99"
            value={valorInput}
            onChange={(e) => setValorInput(e.target.value)}
            className="w-20 px-2 py-1 rounded text-white border"
          />

          <button
            onClick={salvarDado}
            className="bg-red-800 hover:bg-red-800 text-white hover:text-black px-3 py-1 rounded"
          >
            OK
          </button>
        </div>
      )}
    </div>
  );
}
