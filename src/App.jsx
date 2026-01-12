import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import DemoReservas from "./pages/DemoReservas";
import DemoTalleres from "./pages/DemoTalleres";
import DemoEcommerce from "./pages/DemoEcommerce";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo-reservas" element={<DemoReservas />} />
          <Route path="/demo-talleres" element={<DemoTalleres />} />
          <Route path="/demo-ecommerce" element={<DemoEcommerce />} />
        </Routes>
      </main>
      <footer className="text-center py-4 border-top mt-5">
        <small>
          © {new Date().getFullYear()} Elias Valenzuela · Desarrollador Web ·
          WhatsApp: <a href="https://wa.me/56955309296" target="_blank">+56 9 5530 9296</a>
        </small>
      </footer>
    </Router>
  );
}

export default App;
