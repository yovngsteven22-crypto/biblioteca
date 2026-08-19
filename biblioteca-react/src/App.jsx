import { BrowserRouter, Routes, Route } from "react-router-dom";

import Inicio from "./views/Inicio";
import Usuarios from "./views/Usuarios";
import Libros from "./views/Libros";
import Prestamos from "./views/Prestamos";

import FormularioLibros from "./componentes/Libros/FormularioLibros";
import FormularioUsuarios from "./componentes/Usuarios/FormularioUsuarios";
import FormularioPrestamos from "./componentes/Prestamos/FormularioPrestamos";

import Navbar from "./componentes/Navbar";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Inicio />} />

            <Route path="/Usuarios" element={<Usuarios />} />
            <Route
              path="/Usuarios/nuevo"
              element={<FormularioUsuarios />}
            />

            <Route path="/Libros" element={<Libros />} />
            <Route
              path="/Libros/nuevo"
              element={<FormularioLibros />}
            />

            <Route path="/Prestamos" element={<Prestamos />} />
            <Route
              path="/Prestamos/nuevo"
              element={<FormularioPrestamos />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
