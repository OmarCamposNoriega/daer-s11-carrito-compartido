// PARTE 1 — Una tarjeta: un clic en la tarjeta abre la ficha; un clic en «Agregar» SOLO agrega.
import { soles } from "@datos/productos.js";

export default function TarjetaProducto({ producto, onAgregar, onVerDetalle }) {
  return (
    <div className="col">
      <article
        className="card h-100"
        aria-label={producto.nombre}
        onClick={onVerDetalle}
        style={{ cursor: "pointer" }}
      >
        <div className="card-body">
          <h3 className="h6 card-title">{producto.nombre}</h3>
          <p className="card-text mb-2">{soles(producto.precio)}</p>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={(e) => {
              e.stopPropagation();
              onAgregar();
            }}
          >
            Agregar {producto.nombre}
          </button>
        </div>
      </article>
    </div>
  );
}
