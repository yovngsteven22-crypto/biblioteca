import { useState } from "react";
import {
  BookOpen,
  UserRound,
  Hash,
  Tag,
  CalendarDays,
  Library,
  Save,
  X,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../api";

function FormularioLibros() {
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    titulo: "",
    autor: "",
    isbn: "",
    categoria: "",
    editorial: "",
    anio: "",
    cantidad: "",
    descripcion: "",
  });

  const [guardado, setGuardado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await apiRequest("/libros", {
        method: "POST",
        body: JSON.stringify({
          titulo: formulario.titulo,
          autor: formulario.autor,
          categoria: formulario.categoria,
          anio: formulario.anio || null,
          estado: "Disponible",
        }),
      });
      setGuardado(true);
      setTimeout(() => navigate("/Libros"), 1500);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <main className="form-page">
      <div className="form-heading">
        <div>
          <span className="eyebrow">
            <BookOpen size={15} />
            CATÁLOGO
          </span>

          <h1>Registrar libro</h1>

          <p>
            Agrega un nuevo ejemplar al catálogo de la biblioteca.
          </p>
        </div>
      </div>

      {guardado && (
        <div className="success-message">
          <CheckCircle2 size={20} />

          <div>
            <strong>Libro registrado correctamente</strong>
            <span>Regresando al catálogo...</span>
          </div>
        </div>
      )}

      <form className="modern-form" onSubmit={handleSubmit}>
        <section className="form-card">
          <div className="form-card-header">
            <div className="form-section-icon purple-icon">
              <BookOpen size={20} />
            </div>

            <div>
              <h2>Información del libro</h2>
              <p>Datos principales del ejemplar.</p>
            </div>
          </div>

          <div className="form-grid">
            <div className="input-group full">
              <label htmlFor="titulo">
                Título del libro
              </label>

              <div className="input-wrapper">
                <BookOpen size={18} />

                <input
                  id="titulo"
                  name="titulo"
                  type="text"
                  placeholder="Ej. Cien años de soledad"
                  value={formulario.titulo}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="autor">Autor</label>

              <div className="input-wrapper">
                <UserRound size={18} />

                <input
                  id="autor"
                  name="autor"
                  type="text"
                  placeholder="Gabriel García Márquez"
                  value={formulario.autor}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="isbn">ISBN</label>

              <div className="input-wrapper">
                <Hash size={18} />

                <input
                  id="isbn"
                  name="isbn"
                  type="text"
                  placeholder="978-958-..."
                  value={formulario.isbn}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="categoria">Categoría</label>

              <div className="input-wrapper">
                <Tag size={18} />

                <select
                  id="categoria"
                  name="categoria"
                  value={formulario.categoria}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona una categoría</option>
                  <option value="Novela">Novela</option>
                  <option value="Ficción">Ficción</option>
                  <option value="Distopía">Distopía</option>
                  <option value="Fantasía">Fantasía</option>
                  <option value="Ciencia">Ciencia</option>
                  <option value="Historia">Historia</option>
                  <option value="Clásico">Clásico</option>
                  <option value="Infantil">Infantil</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="editorial">Editorial</label>

              <div className="input-wrapper">
                <Library size={18} />

                <input
                  id="editorial"
                  name="editorial"
                  type="text"
                  placeholder="Editorial"
                  value={formulario.editorial}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="anio">Año de publicación</label>

              <div className="input-wrapper">
                <CalendarDays size={18} />

                <input
                  id="anio"
                  name="anio"
                  type="number"
                  min="1000"
                  max="2100"
                  placeholder="2026"
                  value={formulario.anio}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="cantidad">Cantidad de ejemplares</label>

              <div className="input-wrapper">
                <Hash size={18} />

                <input
                  id="cantidad"
                  name="cantidad"
                  type="number"
                  min="1"
                  placeholder="5"
                  value={formulario.cantidad}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group full">
              <label htmlFor="descripcion">Descripción</label>

              <textarea
                id="descripcion"
                name="descripcion"
                rows="5"
                placeholder="Escribe una breve descripción del libro..."
                value={formulario.descripcion}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-cancel"
            onClick={() => navigate("/Libros")}
          >
            <X size={17} />
            Cancelar
          </button>

          <button type="submit" className="btn btn-primary">
            <Save size={17} />
            Guardar libro
          </button>
        </div>
      </form>
    </main>
  );
}

export default FormularioLibros;
