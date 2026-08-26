import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ArrowLeftRight,
  LibraryBig,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { usuario, logoutUser } = useAuth();

  const iniciales = usuario?.nombre
    ? usuario.nombre.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "AD";

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <LibraryBig size={22} />
        </div>
        <div>
          <strong>Biblioteca</strong>
          <span>GESTIÓN</span>
        </div>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-label">MENÚ PRINCIPAL</span>
        <nav>
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            <LayoutDashboard size={19} /> Inicio
          </NavLink>
          <NavLink to="/libros" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            <BookOpen size={19} /> Libros
          </NavLink>
          <NavLink to="/usuarios" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            <Users size={19} /> Usuarios
          </NavLink>
          <NavLink to="/prestamos" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            <ArrowLeftRight size={19} /> Préstamos
          </NavLink>
        </nav>
      </div>

      <div className="user-profile-card">
        <div className="avatar">{iniciales}</div>
        <div className="user-info">
          <strong>{usuario?.nombre || "Administrador"}</strong>
          <span>{usuario?.rol || "Bibliotecario"}</span>
        </div>
        <button onClick={logoutUser} title="Cerrar sesión" className="btn-logout">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}