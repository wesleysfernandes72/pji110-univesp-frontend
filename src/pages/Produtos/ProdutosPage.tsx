import { useEffect, useState } from "react";

import { Layout } from "../../components/layout/Layout";

import { ProdutoForm } from "../../components/produto/ProdutoForm";

import { ProdutoTable } from "../../components/produto/ProdutoTable";

import { produtoService } from "../../services/produto.service";

import type { Produto } from "../../types/produto";

export default function ProdutosPage() {

  const [produtos, setProdutos] =
    useState<Produto[]>([]);

  const [produto, setProduto] =
    useState<Produto>({
      nome: "",
      descricao: ""
    });

  const carregar = async () => {
    const dados =
      await produtoService.listar();

    setProdutos(dados);
  };

  useEffect(() => {
    carregar();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setProduto({
      ...produto,
      [e.target.name]: e.target.value
    });
  };

  const salvar = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    await produtoService.criar(
      produto
    );

    setProduto({
      nome: "",
      descricao: ""
    });

    carregar();
  };

  const excluir = async (
    id: number
  ) => {
    await produtoService.excluir(id);

    carregar();
  };

  return (
    <Layout>

      <div className="card shadow-sm mb-4">

        <div className="card-header">
          Cadastro de Produto
        </div>

        <div className="card-body">

          <ProdutoForm
            produto={produto}
            onChange={handleChange}
            onSubmit={salvar}
          />

        </div>

      </div>

      <div className="card shadow-sm">

        <div className="card-header">
          Produtos
        </div>

        <div className="card-body">

          <ProdutoTable
            produtos={produtos}
            onDelete={excluir}
          />

        </div>

      </div>

    </Layout>
  );
}