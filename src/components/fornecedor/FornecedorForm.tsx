import type { Fornecedor } from "../../types/fornecedor";

interface Props {
  fornecedor: Fornecedor;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  onSubmit: (
    e: React.FormEvent
  ) => void;
}

export function FornecedorForm({
  fornecedor,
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
            value={fornecedor.nome}
            onChange={onChange}
            required
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">
            Email
          </label>

          <input
            type="email"
            className="form-control"
            name="email"
            value={fornecedor.email}
            onChange={onChange}
            required
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">
            Telefone
          </label>

          <input
            type="text"
            className="form-control"
            name="telefone"
            value={fornecedor.telefone}
            onChange={onChange}
            required
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">
            CNPJ
          </label>

          <input
            type="text"
            className="form-control"
            name="cnpj"
            value={fornecedor.cnpj}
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