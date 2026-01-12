import { useMemo, useState } from "react";

const productosBase = [
  {
    id: 1,
    nombre: "Kit de reparación básica",
    descripcion: "Herramientas esenciales para mantenimiento y pequeños ajustes.",
    precio: 19990,
    precioAnterior: 24990,
    categoria: "Herramientas",
    etiqueta: "Oferta",
  },
  {
    id: 2,
    nombre: "Lámpara LED para escritorio",
    descripcion: "Luz fría regulable, ideal para espacio de trabajo o estudio.",
    precio: 14990,
    precioAnterior: null,
    categoria: "Oficina",
    etiqueta: "Nuevo",
  },
  {
    id: 3,
    nombre: "Mouse inalámbrico ergonómico",
    descripcion: "Conexión USB, diseño cómodo para uso prolongado.",
    precio: 9990,
    precioAnterior: 12990,
    categoria: "Computación",
    etiqueta: "Oferta",
  },
  {
    id: 4,
    nombre: "Soporte para notebook ajustable",
    descripcion: "Mejora la postura y ventilación del equipo.",
    precio: 17990,
    precioAnterior: null,
    categoria: "Computación",
    etiqueta: "Recomendado",
  },
  {
    id: 5,
    nombre: "Audífonos inalámbricos",
    descripcion: "Bluetooth con estuche de carga, ideales para uso diario.",
    precio: 26990,
    precioAnterior: 29990,
    categoria: "Electrónica",
    etiqueta: "Más vendido",
  },
  {
    id: 6,
    nombre: "Organizador de cables",
    descripcion: "Pack de correas y clips para mantener todo ordenado.",
    precio: 4990,
    precioAnterior: null,
    categoria: "Accesorios",
    etiqueta: "Nuevo",
  },
];

const categorias = ["Todas", "Computación", "Electrónica", "Oficina", "Herramientas", "Accesorios"];

const ENVIO_BASE = 3990;
const LIMITE_ENVIO_GRATIS = 60000;

function DemoEcommerce() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [pasoCheckout, setPasoCheckout] = useState(1);

  const [nombreCliente, setNombreCliente] = useState("");
  const [correoCliente, setCorreoCliente] = useState("");
  const [mensajeCheckout, setMensajeCheckout] = useState("");

  const productosFiltrados = useMemo(() => {
    return productosBase.filter((p) => {
      const coincideCategoria =
        categoriaSeleccionada === "Todas" || p.categoria === categoriaSeleccionada;
      const coincideBusqueda = p.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase().trim());
      return coincideCategoria && coincideBusqueda;
    });
  }, [categoriaSeleccionada, busqueda]);

  const agregarAlCarrito = (producto) => {
    setPasoCheckout(1);
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);
      if (existe) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const cambiarCantidad = (id, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      setCarrito((prev) => prev.filter((p) => p.id !== id));
      return;
    }
    setCarrito((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, cantidad: nuevaCantidad } : p
      )
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    setPasoCheckout(1);
  };

  const subtotal = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  const envio = subtotal === 0 ? 0 : subtotal >= LIMITE_ENVIO_GRATIS ? 0 : ENVIO_BASE;

  const total = subtotal + envio;

  const continuarCheckout = () => {
    if (carrito.length === 0) return;
    setPasoCheckout(2);
  };

  const confirmarPedido = (e) => {
    e.preventDefault();
    setMensajeCheckout("");

    if (!nombreCliente || !correoCliente) {
      setMensajeCheckout("Por favor completa tu nombre y correo electrónico.");
      return;
    }

    // Solo simulamos el cierre de la compra
    setMensajeCheckout(
      "Pedido registrado en la demo. En un proyecto real, aquí se conectaría con la pasarela de pago y enviaríamos un correo de confirmación."
    );
  };

  return (
    <div className="container my-4">
      <h1 className="h3 mb-3">Demo e-commerce</h1>
      <p className="text-muted mb-4">
        Esta demo muestra un catálogo con filtros, carrito de compras y un flujo
        de checkout básico. En un proyecto real se integra con una pasarela de
        pagos (Webpay, MercadoPago, etc.), gestión de stock y panel de pedidos
        para el negocio.
      </p>

      <div className="row">
        {/* Filtros / catálogo */}
        <div className="col-lg-8 mb-4">
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <div className="row g-2 align-items-end">
                <div className="col-md-4">
                  <label className="form-label">Categoría</label>
                  <select
                    className="form-select"
                    value={categoriaSeleccionada}
                    onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                  >
                    {categorias.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-5">
                  <label className="form-label">Buscar producto</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej: mouse, audífonos..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                  />
                </div>
                <div className="col-md-3 text-md-end">
                  <small className="text-muted">
                    {productosFiltrados.length} producto
                    {productosFiltrados.length !== 1 && "s"} encontrado
                    {productosFiltrados.length !== 1 && "s"}.
                  </small>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            {productosFiltrados.map((p) => (
              <div className="col-md-6 mb-3" key={p.id}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title fw-bold mb-0">{p.nombre}</h5>
                      {p.etiqueta && (
                        <span className="badge bg-primary">{p.etiqueta}</span>
                      )}
                    </div>
                    <p className="card-text flex-grow-1">{p.descripcion}</p>
                    <div className="mb-2">
                      <span className="fw-bold fs-5">
                        ${p.precio.toLocaleString("es-CL")}
                      </span>
                      {p.precioAnterior && (
                        <span className="text-muted text-decoration-line-through ms-2">
                          ${p.precioAnterior.toLocaleString("es-CL")}
                        </span>
                      )}
                    </div>
                    <small className="text-muted mb-2">
                      Categoría: {p.categoria}
                    </small>
                    <button
                      className="btn btn-primary mt-auto"
                      onClick={() => agregarAlCarrito(p)}
                    >
                      Agregar al carrito
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {productosFiltrados.length === 0 && (
              <div className="col-12">
                <div className="alert alert-light border">
                  No se encontraron productos con esos filtros. Prueba cambiando
                  la categoría o el término de búsqueda.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Carrito / checkout */}
        <div className="col-lg-4">
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="card-title fw-bold mb-0">Carrito de compras</h5>
                <span className="badge bg-secondary">
                  {carrito.length} ítem{carrito.length !== 1 && "s"}
                </span>
              </div>

              {carrito.length === 0 ? (
                <p className="text-muted mt-2">
                  Aún no hay productos en el carrito. Agrega productos desde el
                  catálogo para ver el resumen acá.
                </p>
              ) : (
                <>
                  <ul className="list-group mb-3">
                    {carrito.map((item) => (
                      <li
                        key={item.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        <div>
                          <strong>{item.nombre}</strong>
                          <br />
                          <small className="text-muted">
                            ${item.precio.toLocaleString("es-CL")} c/u
                          </small>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <input
                            type="number"
                            min="1"
                            className="form-control form-control-sm"
                            style={{ width: "70px" }}
                            value={item.cantidad}
                            onChange={(e) =>
                              cambiarCantidad(
                                item.id,
                                Number(e.target.value)
                              )
                            }
                          />
                          <span className="fw-bold">
                            $
                            {(
                              item.precio * item.cantidad
                            ).toLocaleString("es-CL")}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="d-flex justify-content-between mb-1">
                    <span>Subtotal:</span>
                    <span>${subtotal.toLocaleString("es-CL")}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span>
                      Envío{" "}
                      {subtotal >= LIMITE_ENVIO_GRATIS && (
                        <small className="text-success">
                          (envío gratis sobre $
                          {LIMITE_ENVIO_GRATIS.toLocaleString("es-CL")})
                        </small>
                      )}
                    </span>
                    <span>
                      {envio === 0
                        ? "Gratis"
                        : `$${envio.toLocaleString("es-CL")}`}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-bold">Total:</span>
                    <span className="fw-bold fs-5">
                      ${total.toLocaleString("es-CL")}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between gap-2">
                    <button
                      className="btn btn-outline-danger btn-sm"
                      type="button"
                      onClick={vaciarCarrito}
                    >
                      Vaciar carrito
                    </button>
                    <button
                      className="btn btn-success flex-grow-1"
                      type="button"
                      onClick={continuarCheckout}
                    >
                      Continuar con el pedido
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Paso 2: datos cliente (checkout) */}
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-2">Checkout (demo)</h5>
              <p className="text-muted small">
                Paso 1: Carrito · <strong>Paso 2: Datos del cliente</strong>
              </p>

              {carrito.length === 0 ? (
                <p className="text-muted">
                  Primero agrega productos al carrito para continuar con el
                  pedido.
                </p>
              ) : (
                <form onSubmit={confirmarPedido}>
                  <div className="mb-2">
                    <label className="form-label">Nombre completo</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nombreCliente}
                      onChange={(e) => setNombreCliente(e.target.value)}
                      disabled={pasoCheckout !== 2}
                    />
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Correo electrónico</label>
                    <input
                      type="email"
                      className="form-control"
                      value={correoCliente}
                      onChange={(e) => setCorreoCliente(e.target.value)}
                      disabled={pasoCheckout !== 2}
                    />
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Comentario (opcional)</label>
                    <textarea
                      className="form-control"
                      rows="2"
                      placeholder="Ej: Entregar en horario laboral, llamar antes..."
                      disabled={pasoCheckout !== 2}
                    ></textarea>
                  </div>

                  {mensajeCheckout && (
                    <div className="alert alert-info mt-2">
                      {mensajeCheckout}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary w-100 mt-2"
                    disabled={pasoCheckout !== 2}
                  >
                    Confirmar pedido (demo)
                  </button>
                  <p className="text-muted small mt-2 mb-0">
                    En un sistema real, este botón enviaría la orden al backend
                    y redirigiría a la pasarela de pago o confirmación del
                    pedido.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DemoEcommerce;
