import type { Produto } from "../../types/produto";

interface Props {
  produto: Produto;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onSubmit: (
    e: React.FormEvent
  ) => void;
}

export function ProdutoForm({
  produto,
  onChange,
  onSubmit
}: Props) {
  return (
    <form onSubmit={onSubmit}>
      <div className="row">

        <div className="col-md-6 mb-3">
          <label className="form-label">
            Nome
          </label>

          <input
            type="text"
            className="form-control"
            name="nome"
            value={produto.nome}
            onChange={onChange}
            required
          />
        </div>

        <div className="col-12 mb-3">
          <label className="form-label">
            Descrição
          </label>

          <textarea
            className="form-control"
            rows={4}
            name="descricao"
            value={produto.descricao}
            onChange={onChange}
            required
          />
        </div>

      </div>

      <button
        type="submit"
        className="btn btn-primary"
      >
        Salvar
      </button>
    </form>
  );
}