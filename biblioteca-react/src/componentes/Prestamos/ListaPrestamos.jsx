import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Inicio() {
  const [stats, setStats] = useState({
    librosDisponibles: 0,
    totalUsuarios: 0,
    prestamosActivos: 0,
    devueltosMes: 0,
    prestamosVencidos: 0,
  });

  useEffect(() => {
    apiRequest("/prestamos/estadisticas")
      .then((data) => setStats(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span>Libros disponibles</span>
        <h2>{stats.librosDisponibles.toLocaleString()}</h2>
      </div>

      <div className="stat-card">
        <span>Usuarios registrados</span>
        <h2>{stats.totalUsuarios}</h2>
      </div>

      <div className="stat-card">
        <span>Préstamos activos</span>
        <h2>{stats.prestamosActivos}</h2>
      </div>
    </div>
  );
}