import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      {/* Hero */}
      <section className="row align-items-center my-5">
        <div className="col-md-7">
          <h1 className="display-5 fw-bold">
            Desarrollo de sitios web, reservas y e-commerce para tu negocio
          </h1>
          <p className="lead mt-3">
            Soy <strong>Elias Valenzuela</strong>, Ingeniero Civil Informático,
            especializado en crear soluciones web a medida para pymes y
            emprendedores: sistemas de reservas, gestión de talleres y tiendas
            online listas para vender.
          </p>
          <div className="d-flex flex-wrap gap-2 mt-3">
            <a
              href="https://wa.me/56955309296?text=Hola%20Elias,%20quiero%20cotizar%20una%20página%20web"
              className="btn btn-success btn-lg"
              target="_blank"
            >
              Cotiza tu web por WhatsApp
            </a>
            <a href="#demos" className="btn btn-outline-secondary btn-lg">
              Ver demos
            </a>
          </div>
        </div>
        <div className="col-md-5 mt-4 mt-md-0">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title fw-bold">Por qué trabajar conmigo</h5>
              <ul className="mb-0">
                <li>Experiencia en reservas, talleres y e-commerce.</li>
                <li>Diseños modernos, adaptados a celular y computador.</li>
                <li>Soporte cercano y lenguaje simple, sin tecnicismos.</li>
                <li>Integración con WhatsApp, correo y pasarelas de pago.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="my-5">
        <h2 className="h3 mb-4">Qué puedo desarrollar para tu negocio</h2>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-bold">Web para reservas</h5>
                <p className="card-text">
                  Ideal para peluquerías, barberías, centros estéticos, médicos
                  y más. Evita horas duplicadas y ve todas las reservas en un
                  panel claro.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-bold">Gestión de talleres</h5>
                <p className="card-text">
                  Publica tus talleres, gestiona cupos, lista de inscritos y
                  envía confirmaciones. Ideal para academias, cursos y
                  capacitaciones.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-bold">Tienda online (e-commerce)</h5>
                <p className="card-text">
                  Catálogo de productos, carrito de compras y proceso de pago.
                  Perfecto para tiendas pequeñas que quieren vender 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demos */}
      <section id="demos" className="my-5">
        <h2 className="h3 mb-4">Demos funcionales</h2>
        <p>
          Estas demos muestran cómo podría verse y funcionar tu sistema. Todo es
          adaptable al rubro de tu negocio.
        </p>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">Demo Reservas</h5>
                <p className="card-text flex-grow-1">
                  Agenda de horas sin solaparse, vista cliente y panel para el
                  dueño donde ve todas las reservas del día.
                </p>
                <Link to="/demo-reservas" className="btn btn-primary mt-auto">
                    Ver demo
                </Link>
              </div>
            </div>
          </div>

       <div className="col-md-4 mb-3">
        <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
            <h5 className="card-title fw-bold">Taller mecánico / servicio técnico</h5>
            <p className="card-text">
                Registro de órdenes de trabajo, estado de cada reparación y prioridad.
                Ideal para talleres mecánicos, servicio técnico de celulares,
                computadoras, consolas y electrónica en general.
            </p>
              <Link to="/demo-talleres" className="btn btn-primary mt-auto">
                Ver demo
                </Link>
            </div>
        </div>
        </div>


          <div className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">Demo E-commerce</h5>
                <p className="card-text flex-grow-1">
                  Catálogo de productos con carrito de compras. Pensado para
                  mostrar cómo sería una tienda lista para vender.
                </p>
                <Link to="/demo-ecommerce" className="btn btn-primary mt-auto">
                Ver demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
