// PARTE 2 — Una fila del carrito.
import { soles } from "@datos/productos.js";

export default function ItemCarrito({ item, onQuitar }) {
  const subtotal = Number(item.precio) * item.cantidad;

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center gap-2">
      <span>
        {item.nombre} <span className="text-body-secondary">× {item.cantidad}</span>
      </span>
      <span>{soles(subtotal)}</span>
      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onQuitar}>
        Quitar {item.nombre}
      </button>
    </li>
  );
}
