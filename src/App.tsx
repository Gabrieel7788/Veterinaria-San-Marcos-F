import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Navbar } from './componentes/organismos/Navbar';
import { Footer } from './componentes/organismos/Footer';
import { Inicio } from './paginas/Inicio';
import { Catalogo } from './paginas/Catalogo';
import { Novedades } from './paginas/Novedades';
import { DetalleNovedad } from './paginas/DetalleNovedad';
import { Nosotros } from './paginas/Nosotros';
import { Contacto } from './paginas/Contacto';
import { Login } from './paginas/Login';
import { Registro } from './paginas/Registro';
import { Admin } from './paginas/Admin';
import { Servicios } from './paginas/Servicios';
import { MisMascotas } from './paginas/MisMascotas';
import { MisCitas } from './paginas/MisCitas';
import { RecepcionCitas } from './paginas/RecepcionCitas';
import { FichasClinicas } from './paginas/FichasClinicas';
import { ControlSesion } from './componentes/organismos/ControlSesion';
import { RutaProtegida } from './componentes/organismos/RutaProtegida';

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">

        <ControlSesion />

        <Navbar />

        <main className="container-fluid pb-5 flex-grow-1">
          <Routes>
            {/* Rutas públicas */}
            <Route path="/" element={<Inicio />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/novedades" element={<Novedades />} />
            <Route path="/novedades/:id" element={<DetalleNovedad />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/servicios" element={<Servicios />} />

            {/* Administración: solo administrador */}
            <Route
              path="/admin"
              element={
                <RutaProtegida rolesPermitidos={['ADMINISTRADOR']}>
                  <Admin />
                </RutaProtegida>
              }
            />

            {/* Mascotas: solo dueño de mascota */}
            <Route
              path="/mascotas"
              element={
                <RutaProtegida rolesPermitidos={['DUENO_MASCOTA']}>
                  <MisMascotas />
                </RutaProtegida>
              }
            />

            {/* Citas: solo dueño de mascota */}
            <Route
              path="/citas"
              element={
                <RutaProtegida rolesPermitidos={['DUENO_MASCOTA']}>
                  <MisCitas />
                </RutaProtegida>
              }
            />

            {/* Recepción: recepcionista o administrador */}
            <Route
              path="/recepcion"
              element={
                <RutaProtegida
                  rolesPermitidos={['RECEPCIONISTA', 'ADMINISTRADOR']}
                >
                  <RecepcionCitas />
                </RutaProtegida>
              }
            />

            {/* Fichas clínicas: recepcionista o administrador */}
            <Route
              path="/fichas-clinicas"
              element={
                <RutaProtegida
                  rolesPermitidos={['RECEPCIONISTA', 'ADMINISTRADOR']}
                >
                  <FichasClinicas />
                </RutaProtegida>
              }
            />

            {/* Página para rutas inexistentes */}
            <Route
              path="*"
              element={
                <section className="container text-center py-5">
                  <h1 className="display-4 fw-bold text-primary">
                    Error 404
                  </h1>

                  <h2>Página no encontrada</h2>

                  <p className="text-muted mt-3">
                    La página que buscas no existe o no está disponible.
                  </p>

                  <Link to="/" className="btn btn-primary mt-3">
                    Volver al Inicio
                  </Link>
                </section>
              }
            />
          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
