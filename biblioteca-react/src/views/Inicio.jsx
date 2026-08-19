import { useNavigate } from "react-router-dom";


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
    imagen:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=80",
  },
  {
    titulo: "El arte de la guerra",
    autor: "Sun Tzu",
    imagen:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=700&q=80",
  },
  {
    titulo: "Historias de papel",
    autor: "Colección Biblioteca",
    imagen:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700&q=80",
  },
];

function Inicio() {
  const navigate = useNavigate();
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={16} />
            PANEL DE CONTROL
          </div>

          <h1>
            Tu biblioteca,
            <br />
            <span>todo en un solo lugar.</span>
          </h1>

          <p>
            Administra libros, usuarios y préstamos desde una interfaz
            sencilla, rápida y pensada para disfrutar la gestión.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary">
              <Plus size={18} />
              Nuevo préstamo
            </button>

            <button className="btn btn-secondary">
              Ver catálogo
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="hero-circle"></div>
          <BookOpen size={100} strokeWidth={1} />
        </div>
      </section>

      <section className="stats-grid">
        <article className="stat-card purple">
          <div className="stat-icon">
            <BookOpen />
          </div>

          <div>
            <span>Libros disponibles</span>
            <strong>1,248</strong>
            <small>
              <TrendingUp size={13} /> +8.4% este mes
            </small>
          </div>
        </article>

        <article className="stat-card orange">
          <div className="stat-icon">
            <Users />
          </div>

          <div>
            <span>Usuarios registrados</span>
            <strong>486</strong>
            <small>
              <TrendingUp size={13} /> +12 nuevos
            </small>
          </div>
        </article>

        <article className="stat-card blue">
          <div className="stat-icon">
            <ArrowLeftRight />
          </div>

          <div>
            <span>Préstamos activos</span>
            <strong>73</strong>
            <small>18 vencen esta semana</small>
          </div>
        </article>

        <article className="stat-card green">
          <div className="stat-icon">
            <Clock3 />
          </div>

          <div>
            <span>Devoluciones hoy</span>
            <strong>24</strong>
            <small>6 pendientes</small>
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

            <button
  className="btn btn-primary"
  onClick={() => navigate("/Libros/nuevo")}
>
  <Plus size={18} />
  Agregar libro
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

            <div className="activity-item">
              <div className="activity-avatar orange-avatar">JC</div>

              <div className="activity-info">
                <strong>Juan Carlos</strong>
                <span>Devolvió "1984"</span>
              </div>

              <time>08:56</time>
            </div>

            <div className="activity-item">
              <div className="activity-avatar blue-avatar">LP</div>

              <div className="activity-info">
                <strong>Laura Pérez</strong>
                <span>Registró un nuevo usuario</span>
              </div>

              <time>08:31</time>
            </div>

            <div className="activity-item">
              <div className="activity-avatar green-avatar">AS</div>

              <div className="activity-info">
                <strong>Andrés Silva</strong>
                <span>Reservó "El Hobbit"</span>
              </div>

              <time>Ayer</time>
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
