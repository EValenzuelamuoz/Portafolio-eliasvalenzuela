import { useState, useMemo } from "react";

const tiposEquipo = [
  "Automóvil",
  "Camioneta",
  "Moto",
  "Notebook",
  "PC de escritorio",
  "Celular",
  "Consola de videojuegos",
  "Otro",
];

const estadosPosibles = [
  "En diagnóstico",
  "En reparación",
  "En espera de repuestos",
  "Listo para retirar",
  "Entregado",
];

const prioridades = ["Normal", "Alta", "Urgente"];

function sumarDias(fecha, dias) {
  const f = new Date(fecha);
  f.setDate(f.getDate() + dias);
  return f;
}

function DemoTalleres() {
  const [cliente, setCliente] = useState("");
  const [equipo, setEquipo] = useState(tiposEquipo[0]);
  const [descripcion, setDescripcion] = useState("");
  const [estado, setEstado] = useState(estadosPosibles[0]);
  const [prioridad, setPrioridad] = useState(prioridades[0]);
  const [diasPlazo, setDiasPlazo] = useState(3);

  const [ordenes, setOrdenes] = useState([]);
  const [contadorOrden, setContadorOrden] = useState(1001); // N° de orden
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [mensaje, setMensaje] = useState("");

  // Consulta por número de orden
  const [numeroBusqueda, setNumeroBusqueda] = useState("");
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);
  const [mensajeBusqueda, setMensajeBusqueda] = useState("");

  const ordenesFiltradas = useMemo(() => {
    if (filtroEstado === "Todos") return ordenes;
    return ordenes.filter((o) => o.estado === filtroEstado);
  }, [ordenes, filtroEstado]);

  const handleCrearOrden = (e) => {
    e.preventDefault();
    setMensaje("");

    if (!cliente || !descripcion) {
      setMensaje("Completa al menos nombre del cliente y descripción de la falla.");
      return;
    }

    const fechaIngreso = new Date();
    const dias = Number(diasPlazo) || 1;
    const fechaEstimada = sumarDias(fechaIngreso, dias);

    const nuevaOrden = {
      id: Date.now(),
      numeroOrden: contadorOrden,
      cliente: cliente.trim(),
      equipo,
      descripcion: descripcion.trim(),
      estado,
      prioridad,
      fechaIngreso,
      fechaEstimada,
      diasPlazo: dias,
    };

    setOrdenes((prev) => [nuevaOrden, ...prev]);
    setContadorOrden((prev) => prev + 1);

    setMensaje(
      `Orden creada correctamente. N° de orden: ${nuevaOrden.numeroOrden}`
    );

    setCliente("");
    setDescripcion("");
    setEstado(estadosPosibles[0]);
    setPrioridad(prioridades[0]);
    setEquipo(tiposEquipo[0]);
    setDiasPlazo(3);
  };

  const handleBuscarOrden = (e) => {
    e.preventDefault();
    setMensajeBusqueda("");
    setResultadoBusqueda(null);

    if (!numeroBusqueda) {
      setMensajeBusqueda("Ingresa un número de orden.");
      return;
    }

    const numero = Number(numeroBusqueda);
    const encontrada = ordenes.find((o) => o.numeroOrden === numero);

    if (!encontrada) {
      setMensajeBusqueda("No se encontró ninguna orden con ese número.");
      return;
    }

    setResultadoBusqueda(encontrada);
  };

  const actualizarEstadoOrden = (numeroOrden, nuevoEstado) => {
    setOrdenes((prev) =>
      prev.map((o) =>
        o.numeroOrden === numeroOrden ? { ...o, estado: nuevoEstado } : o
      )
    );

    // Si justo se está viendo esta orden en la búsqueda, también la actualizamos
    setResultadoBusqueda((prev) =>
      prev && prev.numeroOrden === numeroOrden
        ? { ...prev, estado: nuevoEstado }
        : prev
    );
  };

  const badgeEstado = (estado) => {
    switch (estado) {
      case "En diagnóstico":
        return "bg-secondary";
      case "En reparación":
        return "bg-primary";
      case "En espera de repuestos":
        return "bg-warning text-dark";
      case "Listo para retirar":
        return "bg-success";
      case "Entregado":
        return "bg-dark";
      default:
        return "bg-secondary";
    }
  };

  const badgePrioridad = (prio) => {
    switch (prio) {
      case "Alta":
      case "Urgente":
        return "bg-danger";
      default:
        return "bg-info";
    }
  };

  return (
    <div className="container my-4">
      <h1 className="h3 mb-3">Demo sistema para taller mecánico / servicio técnico</h1>
      <p className="text-muted mb-4">
        Sistema pensado para talleres mecánicos y servicios técnicos de
        electrónica. Permite registrar órdenes de trabajo con número de orden,
        plazo estimado de entrega y consultar el estado usando ese número.
        Además, el taller puede ir actualizando el estado de cada orden a medida
        que avanza el trabajo.
      </p>

      <div className="row">
        {/* Formulario de nueva orden */}
        <div className="col-lg-5 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold">Registrar nueva orden</h5>
              <p className="text-muted small">
                Próximo número de orden: <strong>{contadorOrden}</strong>
              </p>
              <form onSubmit={handleCrearOrden}>
                <div className="mb-3">
                  <label className="form-label">Nombre del cliente</label>
                  <input
                    type="text"
                    className="form-control"
                    value={cliente}
                    onChange={(e) => setCliente(e.target.value)}
                    placeholder="Ej: Juan Pérez"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Tipo de equipo / vehículo</label>
                  <select
                    className="form-select"
                    value={equipo}
                    onChange={(e) => setEquipo(e.target.value)}
                  >
                    {tiposEquipo.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Descripción de la falla</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Ej: No enciende, hace ruido metálico, se reinicia solo, etc."
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">Estado inicial</label>
                  <select
                    className="form-select"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                  >
                    {estadosPosibles.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="row">
                  <div className="col-6 mb-3">
                    <label className="form-label">Prioridad</label>
                    <select
                      className="form-select"
                      value={prioridad}
                      onChange={(e) => setPrioridad(e.target.value)}
                    >
                      {prioridades.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-6 mb-3">
                    <label className="form-label">
                      Plazo estimado (días)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      className="form-control"
                      value={diasPlazo}
                      onChange={(e) => setDiasPlazo(e.target.value)}
                    />
                  </div>
                </div>

                {mensaje && <div className="alert alert-info">{mensaje}</div>}

                <button type="submit" className="btn btn-primary w-100">
                  Crear orden (demo)
                </button>
              </form>
              <p className="text-muted small mt-3 mb-0">
                En el sistema real, el cliente puede recibir su N° de orden por
                WhatsApp o correo, junto con el plazo estimado y actualización
                de estados.
              </p>
            </div>
          </div>

          {/* Consulta por número de orden (para clientes) */}
          <div className="card shadow-sm mt-4">
            <div className="card-body">
              <h5 className="card-title fw-bold">
                Consulta de estado por N° de orden
              </h5>
              <p className="text-muted small">
                Esta sección simula lo que vería el cliente al consultar en tu
                página web.
              </p>
              <form className="mb-3" onSubmit={handleBuscarOrden}>
                <div className="input-group">
                  <span className="input-group-text">N°</span>
                  <input
                    type="number"
                    className="form-control"
                    value={numeroBusqueda}
                    onChange={(e) => setNumeroBusqueda(e.target.value)}
                    placeholder="Ej: 1001"
                  />
                  <button className="btn btn-outline-primary" type="submit">
                    Consultar
                  </button>
                </div>
              </form>

              {mensajeBusqueda && (
                <div className="alert alert-warning py-2">{mensajeBusqueda}</div>
              )}

              {resultadoBusqueda && (
                <div className="alert alert-light border">
                  <p className="mb-1">
                    N° de orden:{" "}
                    <strong>{resultadoBusqueda.numeroOrden}</strong>
                  </p>
                  <p className="mb-1">
                    Cliente: <strong>{resultadoBusqueda.cliente}</strong>
                  </p>
                  <p className="mb-1">
                    Equipo: <strong>{resultadoBusqueda.equipo}</strong>
                  </p>
                  <p className="mb-1">
                    Estado actual:{" "}
                    <span
                      className={`badge ${badgeEstado(
                        resultadoBusqueda.estado
                      )}`}
                    >
                      {resultadoBusqueda.estado}
                    </span>
                  </p>
                  <p className="mb-1">
                    Prioridad:{" "}
                    <span
                      className={`badge ${badgePrioridad(
                        resultadoBusqueda.prioridad
                      )}`}
                    >
                      {resultadoBusqueda.prioridad}
                    </span>
                  </p>
                  <p className="mb-1">
                    Plazo estimado:{" "}
                    <strong>
                      {resultadoBusqueda.fechaEstimada.toLocaleDateString()}
                    </strong>{" "}
                    ({resultadoBusqueda.diasPlazo} día
                    {resultadoBusqueda.diasPlazo > 1 ? "s" : ""} desde el
                    ingreso)
                  </p>
                  <p className="mb-0 text-muted small">
                    Descripción: {resultadoBusqueda.descripcion}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Panel de órdenes */}
        <div className="col-lg-7">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title fw-bold mb-0">
                  Órdenes de trabajo del taller
                </h5>
                <div className="d-flex align-items-center gap-2">
                  <span className="small text-muted">Filtrar por estado:</span>
                  <select
                    className="form-select form-select-sm"
                    style={{ width: "220px" }}
                    value={filtroEstado}
                    onChange={(e) => setFiltroEstado(e.target.value)}
                  >
                    <option value="Todos">Todos</option>
                    {estadosPosibles.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {ordenesFiltradas.length === 0 ? (
                <p className="text-muted">
                  Aún no hay órdenes registradas. A medida que vayas creando
                  órdenes, aparecerán aquí con su número, estado, prioridad y
                  plazo estimado. Desde aquí el taller puede actualizar el
                  estado de cada orden.
                </p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped table-hover align-middle">
                    <thead>
                      <tr>
                        <th>N° orden</th>
                        <th>Fecha ingreso</th>
                        <th>Cliente / equipo</th>
                        <th>Estado (editable)</th>
                        <th>Prioridad</th>
                        <th>Entrega estimada</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ordenesFiltradas.map((o) => (
                        <tr key={o.id}>
                          <td>
                            <strong>{o.numeroOrden}</strong>
                          </td>
                          <td>
                            {o.fechaIngreso.toLocaleDateString()}
                            <br />
                            <small className="text-muted">
                              {o.fechaIngreso.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </small>
                          </td>
                          <td>
                            <strong>{o.cliente}</strong>
                            <br />
                            <small className="text-muted">
                              {o.equipo} ·{" "}
                              {o.descripcion.length > 35
                                ? o.descripcion.slice(0, 35) + "..."
                                : o.descripcion}
                            </small>
                          </td>
                          <td>
                            <div className="d-flex flex-column gap-1">
                              <select
                                className="form-select form-select-sm"
                                value={o.estado}
                                onChange={(e) =>
                                  actualizarEstadoOrden(
                                    o.numeroOrden,
                                    e.target.value
                                  )
                                }
                              >
                                {estadosPosibles.map((estadoOpt) => (
                                  <option key={estadoOpt} value={estadoOpt}>
                                    {estadoOpt}
                                  </option>
                                ))}
                              </select>
                              <span
                                className={`badge ${badgeEstado(o.estado)}`}
                              >
                                {o.estado}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span
                              className={`badge ${badgePrioridad(
                                o.prioridad
                              )}`}
                            >
                              {o.prioridad}
                            </span>
                          </td>
                          <td>
                            {o.fechaEstimada.toLocaleDateString()}
                            <br />
                            <small className="text-muted">
                              (+{o.diasPlazo} día
                              {o.diasPlazo > 1 ? "s" : ""})
                            </small>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <p className="text-muted small mt-3 mb-0">
                En producción, estos cambios de estado se guardarían en la base
                de datos y podrían disparar notificaciones al cliente (por
                ejemplo, cuando la orden pasa a “Listo para retirar”).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DemoTalleres;
