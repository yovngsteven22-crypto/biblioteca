import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  UserRound,
  BookOpen,
  CalendarDays,
  Clock3,
  FileText,
  Save,
  X,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../api";

function FormularioPrestamos() {
  const navigate = useNavigate();

  // Nombres unificados en camelCase para el estado local
  const [formulario, setFormulario] = useState({
    usuario: "",
    libro: "",
    fechaPrestamo: "",
    fechaDevolucion: "",
    observaciones: "",
  });

  const [guardado, setGuardado] = useState(false);
  const [usuarios, setUsuarios] = useState([]);
  const [libros, setLibros] = useState([]);

  useEffect(() => {
    Promise.all([apiRequest("/usuarios"), apiRequest("/libros")])
      .then(([usuariosData, librosData]) => {
        setUsuarios(usuariosData);
        setLibros(librosData);
      })
      .catch((error) => alert(error.message));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: value ?? "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formulario.usuario || !formulario.libro || !formulario.fechaPrestamo) {
      alert("El usuario, el libro y la fecha de préstamo son obligatorios");
      return;
    }

    try {
      // Mapeo exacto a las columnas que espera MySQL / Backend
      const payload = {
        id_usuario: parseInt(formulario.usuario, 10),
        id_libro: parseInt(formulario.libro, 10),
        fecha_prestamo: formulario.fechaPrestamo,
        fecha_devolucion: formulario.fechaDevolucion,
        observaciones: formulario.observaciones,
        estado: "Prestado",
      };

      await apiRequest("/prestamos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setGuardado(true);
      setTimeout(() => navigate("/Prestamos"), 1500);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <main className="form-page">
      <div className="form-heading">
        <div>
          <span className="eyebrow">
            <ArrowLeftRight size={15} />
            CIRCULACIÓN
          </span>

          <h1>Nuevo préstamo</h1>

          <p>
            Registra la salida de un libro y establece su fecha de devolución.
          </p>
        </div>
      </div>

      {guardado && (
        <div className="success-message">
          <CheckCircle2 size={20} />

          <div>
            <strong>Préstamo registrado correctamente</strong>
            <span>Regresando al historial...</span>
          </div>
        </div>
      )}

      <form className="modern-form" onSubmit={handleSubmit}>
        <section className="form-card">
          <div className="form-card-header">
            <div className="form-section-icon blue-icon">
              <ArrowLeftRight size={20} />
            </div>

            <div>
              <h2>Detalles del préstamo</h2>
              <p>
                Selecciona el usuario y el ejemplar que será prestado.
              </p>
            </div>
          </div>

          <div className="form-grid">
            <div className="input-group full">
              <label htmlFor="usuario">Usuario</label>

              <div className="input-wrapper">
                <UserRound size={18} />

                <select
                  id="usuario"
                  name="usuario"
                  value={formulario.usuario}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona un usuario</option>
                  {usuarios.map((u) => (
                    <option key={u.id_usuario || u.id} value={u.id_usuario || u.id}>
                      {u.nombre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="input-group full">
              <label htmlFor="libro">Libro</label>

              <div className="input-wrapper">
                <BookOpen size={18} />

                <select
                  id="libro"
                  name="libro"
                  value={formulario.libro}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona un libro</option>
                  {libros.map((l) => (
                    <option
                      key={l.id_libro || l.id}
                      value={l.id_libro || l.id}
                      disabled={l.disponibles === 0}
                    >
                      {l.titulo} - {l.estado || "Disponible"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="fechaPrestamo">
                Fecha de préstamo
              </label>

              <div className="input-wrapper">
                <CalendarDays size={18} />

                <input
                  id="fechaPrestamo"
                  type="date"
                  name="fechaPrestamo"
                  value={formulario.fechaPrestamo}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="fechaDevolucion">
                Fecha de devolución
              </label>

              <div className="input-wrapper">
                <Clock3 size={18} />

                <input
                  id="fechaDevolucion"
                  name="fechaDevolucion"
                  type="date"
                  value={formulario.fechaDevolucion}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group full">
              <label htmlFor="observaciones">
                Observaciones
              </label>

              <div className="textarea-wrapper">
                <FileText size={18} />

                <textarea
                  id="observaciones"
                  name="observaciones"
                  rows="5"
                  placeholder="Alguna observación sobre el préstamo..."
                  value={formulario.observaciones}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="form-info">
          <Clock3 size={17} />

          <span>
            El período recomendado de préstamo es de
            <strong> 14 días.</strong>
          </span>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-cancel"
            onClick={() => navigate("/Prestamos")}
          >
            <X size={17} />
            Cancelar
          </button>

          <button type="submit" className="btn btn-primary">
            <Save size={17} />
            Registrar préstamo
          </button>
        </div>
      </form>
    </main>
  );
}

export default FormularioPrestamos;