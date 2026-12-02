export interface Computador {
  id: string;
  marca: string;
  modelo: string;
}

export type ComputadorInput = Omit<Computador, "id">;