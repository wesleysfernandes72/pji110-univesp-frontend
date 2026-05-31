import { api } from "./api";
import type { Fornecedor } from "../types/fornecedor";

export const fornecedorService = {
  listar: async (): Promise<Fornecedor[]> => {
    const { data } = await api.get("/fornecedor");
    return data;
  },

  criar: async (fornecedor: Fornecedor) => {
    const { data } = await api.post(
      "/fornecedor",
      fornecedor
    );

    return data;
  },

  atualizar: async (
    id: number,
    fornecedor: Fornecedor
  ) => {
    const { data } = await api.put(
      `/fornecedor/${id}`,
      fornecedor
    );

    return data;
  },

  excluir: async (id: number) => {
    await api.delete(`/fornecedor/${id}`);
  }
};