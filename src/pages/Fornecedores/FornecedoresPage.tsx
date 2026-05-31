import { useEffect, useState } from "react";

import { Layout } from "../../components/layout/Layout";

import { fornecedorService } from "../../services/fornecedor.service";

import type { Fornecedor } from "../../types/fornecedor";

import { FornecedorForm } from "../../components/fornecedor/FornecedorForm";

import { FornecedorTable } from "../../components/fornecedor/FornecedorTable";

export default function FornecedoresPage() {
  const [fornecedores, setFornecedores] =
    useState<Fornecedor[]>([]);

  const [fornecedor, setFornecedor] =
    useState<Fornecedor>({
      nome: "",
      email: "",
      telefone: "",
      cnpj: ""
    });

  const carregar = async () => {
    const data =
      await fornecedorService.listar();

    setFornecedores(data);
  };

  useEffect(() => {
    carregar();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFornecedor({
      ...fornecedor,
      [e.target.name]: e.target.value
    });
  };

  const salvar = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    await fornecedorService.criar(
      fornecedor
    );

    await carregar();

    setFornecedor({
      nome: "",
      email: "",
      telefone: "",
      cnpj: ""
    });
  };

  const excluir = async (
    id: number
  ) => {
    await fornecedorService.excluir(id);

    await carregar();
  };

  return (
    <Layout>

      <div className="card shadow-sm mb-4">

        <div className="card-header">
          Cadastro de Fornecedor
        </div>

        <div className="card-body">
          <FornecedorForm
            fornecedor={fornecedor}
            onChange={handleChange}
            onSubmit={salvar}
          />
        </div>

      </div>

      <div className="card shadow-sm">

        <div className="card-header">
          Fornecedores
        </div>

        <div className="card-body">
          <FornecedorTable
            fornecedores={fornecedores}
            onDelete={excluir}
          />
        </div>

      </div>

    </Layout>
  );
}