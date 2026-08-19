import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ArrowLeftRight,
  LibraryBig,
  Bell,
  Settings,
} from "lucide-react";

function Navbar() {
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
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            <LayoutDashboard size={19} />
            Inicio
          </NavLink>

          <NavLink
            to="/Libros"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            <BookOpen size={19} />
            Libros
          </NavLink>

          <NavLink
            to="/Usuarios"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            <Users size={19} />
            Usuarios
          </NavLink>

          <NavLink
            to="/Prestamos"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            <ArrowLeftRight size={19} />
            Préstamos
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <button className="sidebar-option">
          <Bell size={18} />
          Notificaciones
          <span className="notification-dot"></span>
        </button>

        <button className="sidebar-option">
          <Settings size={18} />
          Configuración
        </button>

        <div className="profile">
          <div className="profile-avatar">AD</div>

          <div>
            <strong>Administrador</strong>
            <span>Bibliotecario</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Navbar;
