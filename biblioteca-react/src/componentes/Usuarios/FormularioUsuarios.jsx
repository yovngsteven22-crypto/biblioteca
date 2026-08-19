import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  IdCard,
  Save,
  X,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../api";

function FormularioUsuarios() {
  const navigate = useNavigate();

 const [formulario, setFormulario] = useState({
  nombre: "",
  correo: "",
  telefono: "",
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
    await apiRequest("/usuarios", {
      method: "POST",
      body: JSON.stringify(formulario),
    });

    setGuardado(true);

    setTimeout(() => {
      navigate("/Usuarios");
    }, 1500);

  } catch (error) {
    console.error("Error:", error);
    alert(error.message);
  }
};

  return (
    <main className="form-page">
      <div className="form-heading">
        <div>
          <span className="eyebrow">
            <UserRound size={15} />
            COMUNIDAD
          </span>

          <h1>Nuevo usuario</h1>

          <p>
            Registra una nueva persona en la biblioteca.
          </p>
        </div>
      </div>

      {guardado && (
        <div className="success-message">
          <CheckCircle2 size={20} />

          <div>
            <strong>Usuario registrado correctamente</strong>
            <span>Regresando al directorio...</span>
          </div>
        </div>
      )}

      <form className="modern-form" onSubmit={handleSubmit}>
        <section className="form-card">
          <div className="form-card-header">
            <div className="form-section-icon orange-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h2>Información personal</h2>
              <p>Datos necesarios para identificar al usuario.</p>
            </div>
          </div>

          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="nombre">Nombre</label>

              <div className="input-wrapper">
                <UserRound size={18} />

                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="María"
                  value={formulario.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>


        
            <div className="input-group">
              <label htmlFor="telefono">Teléfono</label>

              <div className="input-wrapper">
                <Phone size={18} />

                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  placeholder="+57 300 000 0000"
                  value={formulario.telefono}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group full">
  <label htmlFor="correo">Correo electrónico</label>

  <div className="input-wrapper">
    <Mail size={18} />

    <input
      id="correo"
      name="correo"
      type="email"
      placeholder="maria@email.com"
      value={formulario.correo}
      onChange={handleChange}
      required
    />
  </div>
</div>


          </div>
        </section>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-cancel"
            onClick={() => navigate("/Usuarios")}
          >
            <X size={17} />
            Cancelar
          </button>

          <button type="submit" className="btn btn-primary">
            <Save size={17} />
            Guardar usuario
          </button>
        </div>
      </form>
    </main>
  );
}

export default FormularioUsuarios;
