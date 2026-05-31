import type { Produto } from "../../types/produto";

interface Props {
  produtos: Produto[];
  onDelete: (id: number) => void;
}

export function ProdutoTable({
  produtos,
  onDelete
}: Props) {
  return (
    <div className="table-responsive">
      <table className="table table-striped">

        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th style={{ width: "120px" }}>
                Ações
            </th>
          </tr>
        </thead>

        <tbody>

          {produtos.map((produto) => (
            <tr key={produto.id}>
              <td>{produto.id}</td>
              <td>{produto.nome}</td>
              <td>{produto.descricao}</td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    onDelete(produto.id!)
                  }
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