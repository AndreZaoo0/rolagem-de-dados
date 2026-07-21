type Props = {
  quantidade: number;
  setQuantidade: (valor: number) => void;
  bonus: number;
  setBonus: (valor: number) => void;
};

export default function QuantityControl({
  quantidade,
  setQuantidade,
  bonus,
  setBonus,
}: Props) {
  return (
    <div className="text-white grid grid-flow-col justify-center items-center text-center mt-2 gap-2">
      <div className="border-2 border-yellow-400 px-2 py-2 inline-flex gap-2 items-center rounded">
        <label className="whitespace-nowrap">Número de dados:</label>
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={quantidade}
          onChange={(e) => {
            const onlyDigits = e.target.value.replace(/\D/g, "");
            const num = onlyDigits === "" ? 0 : Number(onlyDigits);
            setQuantidade(Math.min(99, Math.max(0, num)));
          }}
          onBlur={() => {
            if (quantidade < 1) setQuantidade(1);
          }}
          className="w-14 text-xl text-center text-white bg-amber-950 rounded"
        />
        <button
          type="button"
          className="border w-8 py-1 text-xl bg-amber-950 rounded"
          onClick={() => setQuantidade(Math.max(1, quantidade - 1))}
        >
          -
        </button>
        <button
          type="button"
          className="border w-8 py-1 text-xl bg-amber-950 rounded"
          onClick={() => setQuantidade(Math.min(99, quantidade + 1))}
        >
          +
        </button>
      </div>
      <div className="border-2 border-yellow-400 px-2 py-2 inline-flex gap-2 items-center rounded">
        <label className="whitespace-nowrap">Bônus:</label>
        <input
          type="text"
          inputMode="numeric"
          value={bonus}
          onChange={(e) => {
            const valor = e.target.value;
            if (valor === "" || valor === "-") return;
            const num = Number(valor.replace(/\D/g, ""));
            if (Number.isFinite(num)) {
              setBonus(Math.min(99, Math.max(-99, num)));
            }
          }}
          className="w-14 text-xl text-center text-white bg-amber-950 rounded"
        />

        <button
          type="button"
          className="border w-8 py-1 text-xl text-white bg-amber-950 rounded"
          onClick={() => setBonus(Math.max(-99, bonus - 1))}
        >
          -
        </button>
        <button
          type="button"
          className="border w-8 py-1 text-xl text-white bg-amber-950 rounded"
          onClick={() => setBonus(Math.min(99, bonus + 1))}
        >
          +
        </button>
      </div>
    </div>
  );
}
