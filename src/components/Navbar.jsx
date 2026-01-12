import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Elias Valenzuela
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/demo-reservas">
                Demo Reservas
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/demo-talleres">
                Demo Talleres
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/demo-ecommerce">
                Demo E-commerce
              </NavLink>
            </li>
            <li className="nav-item ms-lg-3">
              <a
                className="btn btn-success"
                href="https://wa.me/56955309296?text=Hola%20Elias,%20vi%20tu%20portafolio%20y%20quiero%20cotizar%20una%20página%20web"
                target="_blank"
              >
                Escríbeme por WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
