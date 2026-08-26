import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";
import {
  BookOpen,
  Users,
  ArrowLeftRight,
  Clock3,
  TrendingUp,
  Plus,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const librosDestacados = [
  {
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    imagen: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=80",
  },
  {
    titulo: "El arte de la guerra",
    autor: "Sun Tzu",
    imagen: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=700&q=80",
  },
  {
    titulo: "Historias de papel",
    autor: "Colección Biblioteca",
    imagen: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700&q=80",
  },
];

function Inicio() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    librosDisponibles: 0,
    totalUsuarios: 0,
    prestamosActivos: 0,
    devueltosMes: 0,
  });

  useEffect(() => {
    apiRequest("/prestamos/estadisticas")
      .then((data) => setStats(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={16} /> PANEL DE CONTROL
          </div>
          <h1>Tu biblioteca,<br /><span>todo en un solo lugar.</span></h1>
          <p>Administra libros, usuarios y préstamos desde una interfaz sencilla y rápida.</p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => navigate("/prestamos")}>
              <Plus size={18} /> Nuevo préstamo
            </button>
            <button className="btn btn-secondary" onClick={() => navigate("/libros")}>
              Ver catálogo <ChevronRight size={17} />
            </button>
          </div>
        </div>
        <div className="hero-decoration">
          <BookOpen size={100} strokeWidth={1} />
        </div>
      </section>

      <section className="stats-grid">
        <article className="stat-card purple">
          <div className="stat-icon"><BookOpen /></div>
          <div>
            <span>Libros disponibles</span>
            <strong>{stats.librosDisponibles.toLocaleString()}</strong>
            <small><TrendingUp size={13} /> Sincronizado</small>
          </div>
        </article>

        <article className="stat-card orange">
          <div className="stat-icon"><Users /></div>
          <div>
            <span>Usuarios registrados</span>
            <strong>{stats.totalUsuarios}</strong>
            <small><TrendingUp size={13} /> Base de datos</small>
          </div>
        </article>

        <article className="stat-card blue">
          <div className="stat-icon"><ArrowLeftRight /></div>
          <div>
            <span>Préstamos activos</span>
            <strong>{stats.prestamosActivos}</strong>
            <small>En circulación</small>
          </div>
        </article>

        <article className="stat-card green">
          <div className="stat-icon"><Clock3 /></div>
          <div>
            <span>Devueltos este mes</span>
            <strong>{stats.devueltosMes}</strong>
            <small>Registro mensual</small>
          </div>
        </article>
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <div>
              <span className="panel-label">ACTIVIDAD</span>
              <h2>Últimos movimientos</h2>
            </div>
            <button className="btn btn-primary" onClick={() => navigate("/libros")}>
              <Plus size={18} /> Agregar libro
            </button>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-avatar purple-avatar">MG</div>
              <div className="activity-info">
                <strong>María González</strong>
                <span>Retiró "Cien años de soledad"</span>
              </div>
              <time>09:42</time>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <span className="panel-label">SELECCIÓN</span>
              <h2>Libros destacados</h2>
            </div>
          </div>
          <div className="featured-books">
            {librosDestacados.map((libro) => (
              <div className="featured-book" key={libro.titulo}>
                <img src={libro.imagen} alt={libro.titulo} />
                <div>
                  <strong>{libro.titulo}</strong>
                  <span>{libro.autor}</span>
                </div>
                <ChevronRight size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Inicio;