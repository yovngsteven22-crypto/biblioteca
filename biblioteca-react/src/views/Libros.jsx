import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";
import {
  Search,
  Plus,
  BookOpen,
  MoreHorizontal,
  Filter,
  Star,
} from "lucide-react";

const librosIniciales = [
  {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    categoria: "Novela",
    stock: 8,
    estado: "Disponible",
    rating: "4.9",
    imagen:
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=700&q=80",
  },
  {
    titulo: "1984",
    autor: "George Orwell",
    categoria: "Distopía",
    stock: 4,
    estado: "Disponible",
    rating: "4.8",
    imagen:
      "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=700&q=80",
  },
  {
    titulo: "El Principito",
    autor: "Antoine de Saint-Exupéry",
    categoria: "Ficción",
    stock: 2,
    estado: "Bajo stock",
    rating: "4.9",
    imagen:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=80",
  },
  {
    titulo: "El Hobbit",
    autor: "J.R.R. Tolkien",
    categoria: "Fantasía",
    stock: 7,
    estado: "Disponible",
    rating: "4.8",
    imagen:
      "https://images.unsplash.com/photo-1511108690759-009324a90311?w=700&q=80",
  },
  {
    titulo: "Don Quijote",
    autor: "Miguel de Cervantes",
    categoria: "Clásico",
    stock: 1,
    estado: "Bajo stock",
    rating: "4.7",
    imagen:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&q=80",
  },
  {
    titulo: "La metamorfosis",
    autor: "Franz Kafka",
    categoria: "Clásico",
    stock: 5,
    estado: "Disponible",
    rating: "4.6",
    imagen:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700&q=80",
  },
];

function Libros() {
  const navigate = useNavigate();
  const [libros, setLibros] = useState(librosIniciales);

  useEffect(() => {
    apiRequest("/libros").then(setLibros).catch((error) => alert(error.message));
  }, []);

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">CATÁLOGO</span>
          <h1>Todos tus libros.</h1>
          <p>
            Explora, organiza y administra el catálogo de la biblioteca.
          </p>
        </div>

        <button
  className="btn btn-primary"
  onClick={() => navigate("/Libros/nuevo")}
>
  <Plus size={18} />
  Agregar libro
</button>

      </div>

      <section className="catalog-toolbar">
        <div className="search-box">
          <Search size={19} />
          <input placeholder="Buscar por título, autor..." />
        </div>

        <button className="filter-button">
          <Filter size={17} />
          Categoría
        </button>

        <button className="filter-button">
          <BookOpen size={17} />
          Disponibilidad
        </button>
      </section>

      <section className="books-grid">
        {libros.map((libro) => (
            <article className="book-card" key={libro.id_libro || libro.titulo}>
            <div className="book-cover">
              <img src={libro.imagen || "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=700&q=80"} alt={libro.titulo} />

              <span
                className={
                  (libro.estado || "Disponible") === "Disponible"
                    ? "status available"
                    : "status warning"
                }
              >
                {libro.estado}
              </span>

              <button className="book-menu">
                <MoreHorizontal size={19} />
              </button>
            </div>

            <div className="book-content">
              <span className="book-category">{libro.categoria}</span>

              <h3>{libro.titulo}</h3>

              <p>{libro.autor}</p>

              <div className="book-footer">
                <span className="rating">
                  <Star size={15} fill="currentColor" />
                  {libro.rating}
                </span>

                <span className="stock">
                  {libro.estado || "Disponible"}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Libros;
