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
    <div className="text-white flex flex-col justify-center items-center text-center mt-2 gap-2">
      <label className="border-2 border-yellow-400 px-2 py-2 inline-flex gap-2 items-center rounded">
        Número de dados:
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
          className="w-14 text-xl text-center text-white bg-amber-400 rounded"
        />
        <button
          className="border w-8 py-1 text-xl bg-amber-950 rounded"
          onClick={() => setQuantidade(Math.max(1, quantidade - 1))}
        >
          -
        </button>
        <button
          className="border w-8 py-1 text-xl bg-amber-950 rounded"
          onClick={() => setQuantidade(Math.min(99, quantidade + 1))}
        >
          +
        </button>
      </label>
      <label className="border-2 border-yellow-400 px-2 py-2 inline-flex gap-2 items-center roundeds">
        Bônus:
        <button
          className="border w-8 py-1 text-xl bg-amber-950 rounded"
          onClick={() => setBonus(Math.max(-99, bonus - 1))}
        >
          -
        </button>
        <span className="text-xl">{bonus}</span>
        <button
          className="border w-8 py-1 text-xl bg-amber-950 rounded"
          onClick={() => setBonus(Math.min(99, bonus + 1))}
        >
          +
        </button>
      </label>
    </div>
  );
}
