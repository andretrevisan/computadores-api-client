import { Computador, ComputadorInput } from "@/types/computador";

const BASE_URL = "https://6afe2fc83a0e70bc8d532dd2.mockapi.io/frontend/api/computador";

export const computadorService = {
  async listar(): Promise<Computador[]> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(BASE_URL, {
        cache: "no-store",
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Não foi possível carregar os computadores (HTTP ${response.status}).`);
      }
      return await response.json();
    } catch (error) {
      if (controller.signal.aborted) {
        throw new Error("A API demorou mais de 10 segundos para responder.");
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  },

  async criar(dados: ComputadorInput): Promise<Computador> {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    if (!response.ok) throw new Error("Erro ao cadastrar computador");
    return response.json();
  },

  async atualizar(id: Computador["id"], dados: ComputadorInput): Promise<Computador> {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    if (response.status === 404) {
      throw new Error(`Computador com ID ${id} não encontrado na API.`);
    }
    if (!response.ok) {
      throw new Error(`Erro ao atualizar computador (HTTP ${response.status}).`);
    }
    return response.json();
  },

  async excluir(id: Computador["id"]): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Erro ao excluir computador");
  },
};