import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import "antd/dist/reset.css";

import { Inicio } from "./pages/Inicio"
import { Pagina404 } from "./pages/Pagina404";

export function App() {

  return (
    <Router>
      <Routes>
        {/* Rota de login */}
        <Route path="/" element={<Inicio />} />

        <Route path="*" element={<Pagina404 />} />
      </Routes>
    </Router>
  )
}

