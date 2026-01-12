import { useState, useMemo } from "react";

const servicios = ["Corte de pelo", "Coloración", "Manicure", "Masaje"];

const slots = {
  mañana: [
    "10:00 am",
    "10:15 am",
    "10:30 am",
    "10:45 am",
    "11:00 am",
    "11:15 am",
    "11:30 am",
    "11:45 am",
  ],
  tarde: [
    "12:00 pm",
    "12:15 pm",
    "12:30 pm",
    "12:45 pm",
    "1:00 pm",
    "1:15 pm",
    "1:30 pm",
    "1:45 pm",
    "2:00 pm",
    "2:15 pm",
    "2:30 pm",
    "2:45 pm",
    "3:00 pm",
    "3:15 pm",
    "3:30 pm",
    "3:45 pm",
    "4:00 pm",
    "4:15 pm",
    "4:30 pm",
    "4:45 pm",
    "5:00 pm",
    "5:15 pm",
    "5:30 pm",
    "5:45 pm",
  ],
  noche: [], // por si luego quieres agregar
};

const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const meses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

function generarDias(cantidad = 14) {
  const hoy = new Date();
  const lista = [];
  for (let i = 0; i < cantidad; i++) {
    const d = new Date(hoy);
    d.setDate(hoy.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    lista.push({
      id: `${yyyy}-${mm}-${dd}`,
      diaSemana: diasSemana[d.getDay()],
      dia: d.getDate(),
      mesTexto: meses[d.getMonth()],
    });
  }
  return lista;
}

function DemoReservas() {
  const dias = useMemo(() => generarDias(14), []);
  const [selectedDayId, setSelectedDayId] = useState(dias[0]?.id || "");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [nombre, setNombre] = useState("");
  const [servicio, setServicio] = useState(servicios[0]);
  const [reservas, setReservas] = useState([]);
  const [mensaje, setMensaje] = useState("");

  const reservasOrdenadas = useMemo(
    () =>
      [...reservas].sort((a, b) =>
        (a.fechaId + a.slot).localeCompare(b.fechaId + b.slot)
      ),
    [reservas]
  );

  const mesActualTexto = useMemo(() => {
    const diaSel = dias.find((d) => d.id === selectedDayId);
    return diaSel ? diaSel.mesTexto : "";
  }, [selectedDayId, dias]);

  const estaTomado = (fechaId, slotTexto) =>
    reservas.some((r) => r.fechaId === fechaId && r.slot === slotTexto);

  const manejarReserva = (e) => {
    e.preventDefault();
    setMensaje("");

    if (!selectedDayId || !selectedSlot) {
      setMensaje("Selecciona una fecha y una hora.");
      return;
    }
    if (!nombre) {
      setMensaje("Ingresa el nombre del cliente.");
      return;
    }

    if (estaTomado(selectedDayId, selectedSlot)) {
      setMensaje("Esa hora ya está tomada. Elige otra.");
      return;
    }

    const nuevaReserva = {
      id: Date.now(),
      fechaId: selectedDayId,
      slot: selectedSlot,
      nombre: nombre.trim(),
      servicio,
    };

    setReservas((prev) => [...prev, nuevaReserva]);
    setMensaje("Reserva creada correctamente.");
    setNombre("");
    setSelectedSlot("");
  };

  return (
    <div className="container my-4">
      <h1 className="h3 mb-3">Demo sistema de reservas</h1>
      <p className="text-muted mb-4">
        Interfaz similar a las plataformas de reserva profesionales: el cliente
        elige la fecha, la hora disponible y luego ingresa sus datos. Las horas
        ya tomadas se bloquean para evitar solapamientos.
      </p>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          {/* Pasos */}
          <div className="booking-steps mb-3">
            <div className="booking-step">
              <div className="booking-step-number active">1</div>
              <div className="booking-step-label active">Fecha y hora</div>
            </div>
            <div className="booking-step">
              <div className="booking-step-number">2</div>
              <div className="booking-step-label">Profesional</div>
            </div>
            <div className="booking-step">
              <div className="booking-step-number">3</div>
              <div className="booking-step-label">Datos de contacto</div>
            </div>
          </div>

          {/* Calendario de días */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="mb-0">Selecciona fecha y hora de tu servicio</h5>
            <span className="text-muted small">
              {mesActualTexto && mesActualTexto}
            </span>
          </div>

          <div className="days-scroll mb-3">
            {dias.map((d) => {
              const activo = d.id === selectedDayId;
              return (
                <button
                  key={d.id}
                  type="button"
                  className={`btn day-pill ${
                    activo ? "btn-dark text-white" : "btn-outline-secondary"
                  }`}
                  onClick={() => {
                    setSelectedDayId(d.id);
                    setSelectedSlot("");
                  }}
                >
                  <div className="small">{d.diaSemana}</div>
                  <div className="fw-bold">{d.dia}</div>
                </button>
              );
            })}
          </div>

          {/* Bloques de horas */}
          <div className="mt-3">
            {/* Mañana */}
            <div className="mb-3">
              <h6 className="text-muted">Mañana</h6>
              <div className="slot-row">
                {slots.mañana.map((s) => {
                  const tomado = estaTomado(selectedDayId, s);
                  const activo = selectedSlot === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      className={`btn slot-pill ${
                        activo ? "btn-dark" : "btn-outline-secondary"
                      }`}
                      disabled={tomado}
                      onClick={() => setSelectedSlot(s)}
                    >
                      {s}
                      {tomado ? " · Tomado" : ""}
                    </button>
                  );
                })}
                {slots.mañana.length === 0 && (
                  <span className="text-muted small">
                    No hay horas configuradas en la mañana.
                  </span>
                )}
              </div>
            </div>

            {/* Tarde */}
            <div className="mb-3">
              <h6 className="text-muted">Tarde</h6>
              <div className="slot-row">
                {slots.tarde.map((s) => {
                  const tomado = estaTomado(selectedDayId, s);
                  const activo = selectedSlot === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      className={`btn slot-pill ${
                        activo ? "btn-dark" : "btn-outline-secondary"
                      }`}
                      disabled={tomado}
                      onClick={() => setSelectedSlot(s)}
                    >
                      {s}
                      {tomado ? " · Tomado" : ""}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Noche */}
            <div className="mb-3">
              <h6 className="text-muted">Noche</h6>
              <div className="slot-row">
                {slots.noche.length === 0 && (
                  <span className="text-muted small">
                    Sin horarios configurados en la noche.
                  </span>
                )}
                {slots.noche.map((s) => {
                  const tomado = estaTomado(selectedDayId, s);
                  const activo = selectedSlot === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      className={`btn slot-pill ${
                        activo ? "btn-dark" : "btn-outline-secondary"
                      }`}
                      disabled={tomado}
                      onClick={() => setSelectedSlot(s)}
                    >
                      {s}
                      {tomado ? " · Tomado" : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resumen fecha/hora seleccionada */}
          <div className="mt-3">
            {selectedSlot ? (
              <div className="alert alert-light border">
                Has seleccionado:{" "}
                <strong>
                  {
                    dias.find((d) => d.id === selectedDayId)?.diaSemana
                  }{" "}
                  {
                    dias.find((d) => d.id === selectedDayId)?.dia
                  }{" "}
                  de {mesActualTexto}, a las {selectedSlot}
                </strong>
              </div>
            ) : (
              <div className="alert alert-light border">
                Elige una fecha y una hora para continuar.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Datos del cliente + servicio */}
      <div className="row">
        <div className="col-md-5 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold">Datos del cliente</h5>
              <form onSubmit={manejarReserva}>
                <div className="mb-3">
                  <label className="form-label">Nombre del cliente</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Ana Pérez"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Servicio</label>
                  <select
                    className="form-select"
                    value={servicio}
                    onChange={(e) => setServicio(e.target.value)}
                  >
                    {servicios.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {mensaje && <div className="alert alert-info">{mensaje}</div>}

                <button type="submit" className="btn btn-primary w-100">
                  Confirmar reserva (demo)
                </button>
              </form>
              <p className="text-muted small mt-3 mb-0">
                En la versión real, estos datos se guardan en una base de datos
                y se podría enviar una confirmación automática por WhatsApp o
                correo al cliente y al negocio.
              </p>
            </div>
          </div>
        </div>

        {/* Panel del dueño */}
        <div className="col-md-7">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title fw-bold">
                Panel del dueño - Reservas registradas
              </h5>
              {reservasOrdenadas.length === 0 ? (
                <p className="text-muted mt-3">
                  Aún no hay reservas. A medida que se vayan creando, aparecerán
                  aquí agrupadas por fecha y hora.
                </p>
              ) : (
                <div className="table-responsive mt-3">
                  <table className="table table-striped table-hover align-middle">
                    <thead>
                      <tr>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Cliente</th>
                        <th>Servicio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservasOrdenadas.map((r) => {
                        const fechaObj = new Date(r.fechaId);
                        return (
                          <tr key={r.id}>
                            <td>
                              {diasSemana[fechaObj.getDay()]}{" "}
                              {fechaObj.getDate()} de{" "}
                              {meses[fechaObj.getMonth()]}
                            </td>
                            <td>{r.slot}</td>
                            <td>{r.nombre}</td>
                            <td>{r.servicio}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="text-muted small mt-3 mb-0">
                Este panel se puede extender con filtros por profesional, rango
                de fechas, exportación a Excel y más.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DemoReservas;
