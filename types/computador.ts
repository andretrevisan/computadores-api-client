export interface Computador {
  id: string | number;
  marca: string;
  modelo: string;
}

export type ComputadorInput = Omit<Computador, "id">;