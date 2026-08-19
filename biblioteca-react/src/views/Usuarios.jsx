import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";
import {
  Search,
  Plus,
  MoreHorizontal,
  Mail,
  BookOpen,
  UserRound,
} from "lucide-react";

function Usuarios() {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    apiRequest("/usuarios").then(setUsuarios).catch((error) => alert(error.message));
  }, []);

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">COMUNIDAD</span>

          <h1>Usuarios.</h1>

          <p>
            Gestiona los miembros que forman parte de tu biblioteca.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/Usuarios/nuevo")}
        >
          <Plus size={18} />
          Nuevo usuario
        </button>
      </div>

      <div className="user-summary">
        <div>
          <UserRound />

          <span>
            <strong>{usuarios.length}</strong>
            usuarios registrados
          </span>
        </div>

        <div>
          <BookOpen />

          <span>
            <strong>73</strong>
            préstamos activos
          </span>
        </div>

        <div>
          <Mail />

          <span>
            <strong>92%</strong>
            usuarios activos
          </span>
        </div>
      </div>

      <section className="panel users-panel">
        <div className="panel-header">
          <div>
            <span className="panel-label">DIRECTORIO</span>

            <h2>Miembros de la biblioteca</h2>
          </div>

          <div className="search-box small">
            <Search size={17} />

            <input placeholder="Buscar usuario..." />
          </div>
        </div>

        <div className="users-table">
          <div className="table-head">
            <span>Usuario</span>
            <span>Préstamos</span>
            <span>Estado</span>
            <span></span>
          </div>

          {usuarios.map((usuario) => (
            <div className="table-row" key={usuario.id_usuario}>
              <div className="user-cell">
                <div
                  className={`activity-avatar ${usuario.color}`}
                >
                  {usuario.nombre.split(" ").map((parte) => parte[0]).join("").slice(0, 2)}
                </div>

                <div>
                  <strong>{usuario.nombre}</strong>
                  <span>{usuario.correo}</span>
                </div>
              </div>

              <span className="loan-count">
                0 libros
              </span>

              <span
                className="user-status active"
              >
                <i></i>
                Activo
              </span>

              <button className="icon-button">
                <MoreHorizontal size={19} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Usuarios;
