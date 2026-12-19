import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navegacion from './components/Navegacion';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import CatalogoLibros from './pages/CatalogoLibros';
import UsuariosPrestamos from './pages/UsuariosPrestamos';
import Contacto from './pages/Contacto';
import NoEncontrado from './pages/NoEncontrado';

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="tw:min-h-screen tw:flex tw:flex-col tw:bg-rosa-suave">
        <Navegacion />
        <main className="tw:flex-1">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/libros" element={<CatalogoLibros />} />
            <Route path="/usuarios" element={<UsuariosPrestamos />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={<NoEncontrado />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;