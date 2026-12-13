import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">
          
          {/* Columna 1: Identidad y Descripción */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="text-uppercase fw-bold text-info mb-3">Veterinaria San Marcos</h5>
            <p className="small text-light text-opacity-75 pe-md-4">
              Comprometidos con el bienestar y la salud integral de tus mascotas. 
              Brindamos atención médica de excelencia con más de 10 años de experiencia clínica.
            </p>
          </div>

          {/* Columna 2: Enlaces de Navegación Rápidos */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="text-uppercase fw-bold text-info mb-3">Portal Rápido</h5>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link to="/" className="text-light text-opacity-75 text-decoration-none">Inicio</Link>
              </li>
              <li className="mb-2">
                <Link to="/catalogo" className="text-light text-opacity-75 text-decoration-none">Catálogo de Servicios</Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto y Horarios (Lo que más llena visualmente) */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="text-uppercase fw-bold text-info mb-3">Contacto y Horarios</h5>
            <ul className="list-unstyled small text-light text-opacity-75">
              <li className="mb-2">
                📍 Ubicación de referencia: Rancagua, Chile
              </li>

              <li className="mb-2">
                📞 Mesa Central: +56 2 2345 6789
              </li>

              <li className="mt-2">
                🕒 <strong>Lunes a viernes:</strong> 09:00 - 18:00 hrs
              </li>

              <li>
                🕒 <strong>Sábados y domingos:</strong> Cerrado
              </li>

              <li className="mt-2 text-info">
                🚨 Consultas de urgencia durante el horario de atención.
              </li>
            </ul>
          </div>

        </div>

        {/* Línea separadora */}
        <hr className="border-secondary mt-2 mb-3" />

        {/* Barra inferior: Copyright y Legales */}
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start small text-light text-opacity-50">
            &copy; {new Date().getFullYear()} Veterinaria San Marcos. Todos los derechos reservados.
          </div>
          <div className="col-md-6 text-center text-md-end small text-light text-opacity-50 mt-2 mt-md-0">
            <Link
              to="/contacto"
              className="text-light text-opacity-50 text-decoration-none me-3"
            >
              Contacto
            </Link>

            <Link
              to="/nosotros"
              className="text-light text-opacity-50 text-decoration-none"
            >
              Sobre nosotros
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};