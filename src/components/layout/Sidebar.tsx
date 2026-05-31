import { Link } from "react-router-dom";

export function Sidebar() {
  return (
    <div
      className="bg-dark text-white"
      style={{
        width: "250px",
        minHeight: "100vh"
      }}
    >
      <div className="p-3">
        <h4>Gestão de Fornecedor e Estoque</h4>
      </div>

      <ul className="nav flex-column">

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/"
          >
            Dashboard
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/fornecedores"
          >
            Fornecedores
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/produtos"
          >
            Produtos
          </Link>
        </li>

      </ul>
    </div>
  );
}