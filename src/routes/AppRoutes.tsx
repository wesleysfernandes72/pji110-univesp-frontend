import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import DashboardPage from "../pages/Dashboard/DashboardPage";

import FornecedoresPage from "../pages/Fornecedores/FornecedoresPage";

import ProdutosPage from "../pages/Produtos/ProdutosPage";

export function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<DashboardPage />}
        />

        <Route
          path="/fornecedores"
          element={<FornecedoresPage />}
        />

        <Route
            path="/produtos"
            element={<ProdutosPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}