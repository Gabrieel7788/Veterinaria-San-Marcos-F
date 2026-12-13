import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import imagenInicio from '../img/perrofeliz.jpg';

const API_CATALOGO = 'http://localhost:8083/api/servicios';

interface ServicioDestacado {
  id: number;
  codigo: string | null;
  nombre: string;
  categoria: string;
  precio: number;
}

export const Inicio = () => {

  const [servicios, setServicios] = useState<ServicioDestacado[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const cargarServicios = async () => {
      try {
        const respuesta = await fetch(API_CATALOGO, {
          signal: controller.signal
        });

        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los servicios.');
        }

        const datos: ServicioDestacado[] =
          await respuesta.json();

        if (!Array.isArray(datos)) {
          throw new Error('Respuesta inválida del catálogo.');
        }

        if (!controller.signal.aborted) {
          const codigosDestacados = ['SV001', 'SV002', 'VA001'];
          const destacados = datos
            .filter(item =>
              codigosDestacados.includes(item.codigo ?? '')
            )
            .sort((a, b) =>
              codigosDestacados.indexOf(a.codigo ?? '') -
              codigosDestacados.indexOf(b.codigo ?? '')
            );

          setServicios(destacados);
        }

      } catch {
        if (!controller.signal.aborted) {
          setError('No fue posible cargar los servicios destacados.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    };

    void cargarServicios();

    return () => controller.abort();
  }, []);

  return (
    <div>

      {/* Presentación */}
      <section className="row align-items-center mb-5 bg-light rounded shadow-sm p-4">
        <div className="col-md-6 text-center text-md-start">
          <h1 className="display-4 fw-bold text-dark">
            Bienvenido a Veterinaria San Marcos
          </h1>

          <p className="lead mt-3 text-muted">
            Cuidamos a tu mascota con el mejor equipo de profesionales.
            Descubre nuestros servicios y agenda tu visita.
          </p>

          <div className="mt-4">
            <Link
              to="/catalogo"
              className="btn btn-primary btn-lg me-3"
            >
              Ver Todos los Servicios
            </Link>
          </div>
        </div>

        <div className="col-md-6 mt-4 mt-md-0">
          <img
            src={imagenInicio}
            alt="Perro feliz en veterinaria"
            className="img-fluid rounded shadow"
          />
        </div>
      </section>

      {/* Servicios destacados */}
      <section className="mb-5">
        <h3 className="text-primary fw-bold text-center mb-4">
          Servicios Destacados
        </h3>

        {cargando && (
          <p className="text-center text-muted">
            Cargando servicios...
          </p>
        )}

        {error && (
          <div className="alert alert-warning">
            {error}
          </div>
        )}

        {!cargando && !error && servicios.length === 0 && (
          <div className="alert alert-info">
            No hay servicios disponibles actualmente.
          </div>
        )}

        <div className="row">
          {servicios.map(servicio => (
            <div className="col-md-4 mb-4" key={servicio.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">

                  <h5 className="card-title fw-bold text-dark">
                    {servicio.nombre}
                  </h5>

                  <p className="text-muted mb-2">
                    {servicio.categoria}
                  </p>

                  <h4 className="text-success fw-bold mb-3">
                    ${Number(servicio.precio).toLocaleString('es-CL')}
                  </h4>

                  <Link
                    to={`/catalogo?destacado=${servicio.id}`}
                    className="btn btn-outline-primary btn-sm"
                  >
                    Ver detalles
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-2">
          <Link
            to="/servicios"
            className="btn btn-outline-primary btn-lg px-5 rounded-pill shadow-sm"
          >
            Ver otros servicios
          </Link>
        </div>
      </section>

    </div>
  );
};
