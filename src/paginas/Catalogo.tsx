import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const API_CATALOGO = 'http://localhost:8083/api/servicios';

interface ServicioCatalogo {
  id: number;
  codigo: string | null;
  nombre: string;
  descripcion: string;
  categoria: string;
  especie: string | null;
  precio: number;
  duracionMinutos: number;
  imagenUrl: string | null;
  observaciones: string | null;
  activo: boolean;
}

export const Catalogo = () => {
  const [servicios, setServicios] = useState<ServicioCatalogo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [parametros] = useSearchParams();
  const idDestacado = parametros.get('destacado');
  const [resaltadoId, setResaltadoId] =
    useState<number | null>(null);

  let rol = '';

  try {
    if (sessionStorage.getItem('tokenVet')) {
      const usuario = JSON.parse(
        sessionStorage.getItem('usuarioVet') || 'null'
      );

      rol = usuario?.rol || '';
    }
  } catch {
    rol = '';
  }

  const esCliente = rol === 'DUENO_MASCOTA';
  const esInvitado = !rol;

  // Consultar los servicios reales del backend
  useEffect(() => {
    const controller = new AbortController();

    const cargarServicios = async () => {
      setCargando(true);
      setError('');

      try {
        const respuesta = await fetch(API_CATALOGO, {
          signal: controller.signal
        });

        if (!respuesta.ok) {
          throw new Error(
            `Error al consultar el catalogo (${respuesta.status})`
          );
        }

        const datos: ServicioCatalogo[] = await respuesta.json();

        if (!Array.isArray(datos)) {
          throw new Error('La respuesta del catalogo no es valida.');
        }

        if (!controller.signal.aborted) {
          setServicios(datos);
        }

      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudo cargar el catalogo.'
          );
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
    useEffect(() => {
  if (cargando || error || !idDestacado) return;

  const id = Number(idDestacado);

  if (
    !Number.isInteger(id) ||
    !servicios.some(item => item.id === id)
  ) {
    return;
  }

  const tarjeta = document.getElementById(
    `servicio-${id}`
  );

  if (!tarjeta) return;

  setResaltadoId(id);

  tarjeta.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });

  // Quitar el efecto después de 2,5 segundos
  const temporizador = window.setTimeout(() => {
    setResaltadoId(null);
  }, 2500);

  return () => window.clearTimeout(temporizador);

}, [cargando, error, servicios, idDestacado]);

  return (
    <div className="container py-4">

      <h2 className="mb-4 text-primary">
        Catálogo de Servicios
      </h2>

      {cargando && (
        <div className="alert alert-info">
          Cargando servicios veterinarios...
        </div>
      )}

      {error && (
        <div className="alert alert-danger">
          No fue posible consultar los servicios.
          <div className="small mt-1">{error}</div>
        </div>
      )}

      {!cargando && !error && servicios.length === 0 && (
        <div className="alert alert-warning">
          No hay servicios disponibles en este momento.
        </div>
      )}

      <div className="row g-4">

        {!cargando && !error && servicios.map(servicio => (

          <div
  id={`servicio-${servicio.id}`}
  className="col-12 col-md-6 col-lg-4"
  key={servicio.id}
>
  <div
    className={`card h-100 ${
      resaltadoId === servicio.id
        ? 'border border-primary border-2 shadow-lg bg-white'
        : 'shadow-sm border-0 bg-light'
    }`}
    style={{
      transition:
        'transform 0.3s ease, box-shadow 0.3s ease',
      transform:
        resaltadoId === servicio.id
          ? 'scale(1.02)'
          : 'scale(1)'
    }}
  >

              <div className="card-body d-flex flex-column">

                <h5 className="card-title text-primary fw-bold">
                  {servicio.nombre}
                </h5>

                <h6 className="card-subtitle mb-3 text-muted">
                  {servicio.categoria}
                  {servicio.especie && ` • ${servicio.especie}`}
                </h6>

                <p className="card-text mb-2">
                  <strong>Duración:</strong>{' '}
                  {servicio.duracionMinutos} min
                </p>

                <p className="card-text mb-2">
                  <strong>Precio referencial:</strong>{' '}
                  ${Number(servicio.precio).toLocaleString('es-CL')}
                </p>

                {servicio.observaciones && (
                  <p className="card-text text-muted small mb-3">
                    {servicio.observaciones}
                  </p>
                )}

                {esCliente && (
                  <Link
                    to={`/citas?servicioId=${servicio.id}`}
                    className="btn btn-primary mt-auto"
                  >
                    📅 Agendar cita
                  </Link>
                )}

                {esInvitado && (
                  <Link
                    to="/login"
                    className="btn btn-outline-primary mt-auto"
                  >
                    Inicia sesión para agendar
                  </Link>
                )}

              </div>
            </div>
          </div>

        ))}

      </div>
    </div>
  );
};
