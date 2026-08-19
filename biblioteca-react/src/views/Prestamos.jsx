import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";


import {
  Search,
  Plus,
  ArrowRight,
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";


function Prestamos() {
  const navigate = useNavigate();
  const [prestamos, setPrestamos] = useState([]);

  useEffect(() => {
    apiRequest("/prestamos").then(setPrestamos).catch((error) => alert(error.message));
  }, []);
  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">CIRCULACIÓN</span>
          <h1>Préstamos.</h1>
          <p>Controla los libros que salen y regresan a la biblioteca.</p>
        </div>

        <button className="btn btn-primary" onClick={() => navigate("/Prestamos/nuevo")}>
          <Plus size={18} />
          Registrar préstamo
        </button>
      </div>

      <div className="loan-cards">
        <article className="loan-card active-loans">
          <div className="loan-card-icon">
            <Clock3 />
          </div>

          <div>
            <span>Préstamos activos</span>
            <strong>73</strong>
          </div>

          <div className="loan-decoration">73</div>
        </article>

        <article className="loan-card returned-loans">
          <div className="loan-card-icon">
            <CheckCircle2 />
          </div>

          <div>
            <span>Devueltos este mes</span>
            <strong>218</strong>
          </div>

          <div className="loan-decoration">218</div>
        </article>

        <article className="loan-card overdue-loans">
          <div className="loan-card-icon">
            <AlertCircle />
          </div>

          <div>
            <span>Préstamos vencidos</span>
            <strong>8</strong>
          </div>

          <div className="loan-decoration">8</div>
        </article>
      </div>

      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="panel-label">HISTORIAL</span>
            <h2>Préstamos recientes</h2>
          </div>

          <div className="search-box small">
            <Search size={17} />
            <input placeholder="Buscar préstamo..." />
          </div>
        </div>

        <div className="loans-list">
          {prestamos.map((prestamo) => (
            <div className="loan-row" key={`${prestamo.usuario}-${prestamo.libro}`}>
              <div className="activity-avatar purple-avatar">
                {prestamo.nombre_usuario?.split(" ").map((parte) => parte[0]).join("").slice(0, 2)}
              </div>

              <div className="loan-person">
                <strong>{prestamo.nombre_usuario}</strong>
                <span>{prestamo.titulo_libro}</span>
              </div>

              <div className="loan-date">
                <span>Prestado</span>
                <strong>
                  <CalendarDays size={14} />
                  {prestamo.fecha_prestamo}
                </strong>
              </div>

              <div className="loan-date">
                <span>Devolución</span>
                <strong>
                  <CalendarDays size={14} />
                  {prestamo.fecha_devolucion || "Pendiente"}
                </strong>
              </div>

              <span
                className={prestamo.estado === "Activo" ? "status-pill success" : "status-pill danger"}
              >
                {prestamo.estado}
              </span>

            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Prestamos;
