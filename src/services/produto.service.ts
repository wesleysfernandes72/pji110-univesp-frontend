import { api } from "./api";
import type { Produto } from "../types/produto";

export const produtoService = {
  listar: async (): Promise<Produto[]> => {
    const { data } = await api.get("/produto/");
    return data;
  },

  buscarPorId: async (id: number) => {
    const { data } = await api.get(`/produto/${id}`);
    return data;
  },

  criar: async (produto: Produto) => {
    const { data } = await api.post(
      "/produto/",
      produto
    );

    return data;
  },

  atualizar: async (
    id: number,
    produto: Produto
  ) => {
    const { data } = await api.put(
      `/produto/${id}`,
      produto
    );

    return data;
  },

  excluir: async (id: number) => {
    await api.delete(`/produto/${id}`);
  }
};