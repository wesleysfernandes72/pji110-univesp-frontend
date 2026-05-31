import type { Fornecedor } from "../../types/fornecedor";

interface Props {
  fornecedores: Fornecedor[];
  onDelete: (id: number) => void;
}

export function FornecedorTable({
  fornecedores,
  onDelete
}: Props) {
  return (
    <div className="table-responsive">

      <table className="table table-striped">

        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>CNPJ</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>

          {fornecedores.map((f) => (
            <tr key={f.id}>
              <td>{f.id}</td>
              <td>{f.nome}</td>
              <td>{f.email}</td>
              <td>{f.telefone}</td>
              <td>{f.cnpj}</td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(f.id!)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}