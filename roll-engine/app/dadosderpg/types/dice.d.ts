export type Lado = {
  valor: number;
  symbol: string | number;
};

export type Historico = {
  id: number;
  valor: number;
  rolls: number[];
  dado: number;
  quantidade: number;
  bonus: number;
  horario: string;
};
