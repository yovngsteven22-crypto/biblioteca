import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./componentes/Navbar"; 
import Login from "./views/Login";
import Inicio from "./views/Inicio";
import Libros from "./views/Libros";
import Prestamos from "./views/Prestamos";
import Usuarios from "./views/Usuarios";

const AppContent = () => {
  const location = useLocation();

  // Ocultar la barra lateral únicamente en la pantalla de Login
  const esLogin = location.pathname === "/login";

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      {/* Mostrar la barra izquierda solo si NO estamos en Login */}
      {!esLogin && <Sidebar />}

      {/* Contenido principal de las vistas */}
      <main className={`flex-1 ${!esLogin ? "p-6" : ""}`}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Inicio />} />
          <Route path="/libros" element={<Libros />} />
          <Route path="/prestamos" element={<Prestamos />} />
          <Route path="/usuarios" element={<Usuarios />} />
        </Routes>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}