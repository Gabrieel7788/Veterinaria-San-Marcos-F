import { Link } from 'react-router-dom';

export const Servicios = () => {
  return (
    <section className="container mt-5 mb-5">
      <h2 className="text-center text-primary mb-4">
        Nuestras Áreas de Atención
      </h2>

      <p className="text-center text-muted mb-5">
        Conoce las principales áreas de atención de Veterinaria
        San Marcos. Puedes consultar las prestaciones disponibles,
        sus precios y duración en nuestro catálogo.
      </p>

      <div className="row g-4">

        {/* Consultas veterinarias */}
        <div className="col-12 col-md-4">
          <div className="card h-100 shadow-sm border-0 bg-light">
            <div className="card-body text-center">
              <h4 className="card-title">
                🩺 Consultas Veterinarias
              </h4>
              <p className="card-text mt-3">
                Evaluaciones generales, controles y consultas
                de urgencia para cuidar la salud de tu mascota.
              </p>
            </div>
          </div>
        </div>

        {/* Vacunacion */}
        <div className="col-12 col-md-4">
          <div className="card h-100 shadow-sm border-0 bg-light">
            <div className="card-body text-center">
              <h4 className="card-title">
                💉 Vacunación
              </h4>
              <p className="card-text mt-3">
                Servicios de vacunación preventiva para perros
                y gatos, según sus necesidades.
              </p>
            </div>
          </div>
        </div>

        {/* Cirugias y examenes */}
        <div className="col-12 col-md-4">
          <div className="card h-100 shadow-sm border-0 bg-light">
            <div className="card-body text-center">
              <h4 className="card-title">
                🏥 Cirugías y Exámenes
              </h4>
              <p className="card-text mt-3">
                Procedimientos quirúrgicos, exámenes clínicos
                y servicios de diagnóstico para mascotas.
              </p>
            </div>
          </div>
        </div>

      </div>

      <div className="text-center mt-5 d-flex justify-content-center flex-wrap gap-3">
        <Link to="/catalogo" className="btn btn-primary">
          Ver Catálogo y Precios
        </Link>

        <Link to="/contacto" className="btn btn-outline-primary">
          Contactar a la Clínica
        </Link>

        <Link to="/" className="btn btn-outline-secondary">
          Volver al Inicio
        </Link>
      </div>
    </section>
  );
};
