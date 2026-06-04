import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-pink-600 p-4 flex gap-6">
        <Link className="text-white font-bold" to="/">
          Home
        </Link>
        <Link className="text-white font-bold" to="/projects">
          Projects
        </Link>
        <Link className="text-white font-bold" to="/about">
          About
        </Link>
        <Link className="text-white font-bold" to="/contact">
          Contact
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
