import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const API_NOTIFICACIONES =
  'http://localhost:8084/api/notificaciones';

interface Notificacion {
  id: number;
  usuarioId: number;
  citaId: number | null;
  tipo: string;
  titulo: string;
  mensaje: string;
  leida: boolean;
  creadaEn: string;
}

const mostrarFecha = (valor: string) => {
  const fecha = new Date(valor);

  if (Number.isNaN(fecha.getTime())) return '';

  return fecha.toLocaleString('es-CL', {
    dateStyle: 'short',
    timeStyle: 'short'
  });
};

export const NotificacionesCampana = () => {
  const [notificaciones, setNotificaciones] =
    useState<Notificacion[]>([]);

  const [abierto, setAbierto] = useState(false);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  const [accionId, setAccionId] = useState<number | null>(null);

  const contenedorRef = useRef<HTMLLIElement>(null);

  const noLeidas = notificaciones.filter(
    notificacion => !notificacion.leida
  ).length;

  const cargarNotificaciones = useCallback(async () => {
    const token = sessionStorage.getItem('tokenVet');

    if (!token) {
      setNotificaciones([]);
      setCargando(false);
      return;
    }

    try {
      const respuesta = await fetch(
        `${API_NOTIFICACIONES}/mias`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          },
          cache: 'no-store'
        }
      );

      if (!respuesta.ok) {
        throw new Error('No se pudieron cargar los avisos.');
      }

      const datos: Notificacion[] = await respuesta.json();

      if (!Array.isArray(datos)) {
        throw new Error('Respuesta inválida.');
      }

      setNotificaciones(datos);
      setError('');
    } catch {
      setError(
        'No se pudieron actualizar las notificaciones.'
      );
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    void cargarNotificaciones();

    const intervalo = window.setInterval(() => {
      void cargarNotificaciones();
    }, 15000);

    const alVolver = () => {
      void cargarNotificaciones();
    };

    window.addEventListener('focus', alVolver);

    return () => {
      window.clearInterval(intervalo);
      window.removeEventListener('focus', alVolver);
    };
  }, [cargarNotificaciones]);

  useEffect(() => {
    if (!abierto) return;

    const cerrarFuera = (evento: PointerEvent) => {
      if (
        contenedorRef.current &&
        !contenedorRef.current.contains(
          evento.target as Node
        )
      ) {
        setAbierto(false);
      }
    };

    const cerrarEscape = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        setAbierto(false);
      }
    };

    document.addEventListener('pointerdown', cerrarFuera);
    document.addEventListener('keydown', cerrarEscape);

    return () => {
      document.removeEventListener('pointerdown', cerrarFuera);
      document.removeEventListener('keydown', cerrarEscape);
    };
  }, [abierto]);

  const marcarLeida = async (id: number) => {
    const token = sessionStorage.getItem('tokenVet');
    if (!token) return;

    setAccionId(id);
    setError('');

    try {
      const respuesta = await fetch(
        `${API_NOTIFICACIONES}/${id}/leer`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!respuesta.ok) {
        throw new Error('Error al marcar como leída.');
      }

      setNotificaciones(actuales =>
        actuales.map(notificacion =>
          notificacion.id === id
            ? { ...notificacion, leida: true }
            : notificacion
        )
      );
    } catch {
      setError('No se pudo marcar la notificación como leída.');
    } finally {
      setAccionId(null);
    }
  };

  const eliminarNotificacion = async (id: number) => {
    const token = sessionStorage.getItem('tokenVet');
    if (!token) return;

    setAccionId(id);
    setError('');

    try {
      const respuesta = await fetch(
        `${API_NOTIFICACIONES}/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!respuesta.ok) {
        throw new Error('Error al eliminar.');
      }

      setNotificaciones(actuales =>
        actuales.filter(notificacion =>
          notificacion.id !== id
        )
      );
    } catch {
      setError('No se pudo eliminar la notificación.');
    } finally {
      setAccionId(null);
    }
  };

  return (
    <li
      className="nav-item dropdown d-flex align-items-center"
      ref={contenedorRef}
    >
      <button
        type="button"
        className="nav-link btn border-0 bg-transparent d-flex align-items-center justify-content-center px-3 position-relative"
        onClick={() => {
          setAbierto(actual => !actual);
          void cargarNotificaciones();
        }}
        aria-label={`Notificaciones: ${noLeidas} sin leer`}
        aria-expanded={abierto}
        aria-controls="panel-notificaciones"
        style={{
          minHeight: '48px',
          color: 'rgba(255,255,255,.75)'
        }}
      >
        <span
          style={{
            fontSize: '1.35rem',
            lineHeight: 1
          }}
        >
          🔔
        </span>

        {noLeidas > 0 && (
          <span
            className="badge rounded-pill bg-danger position-absolute"
            style={{
              top: '8px',
              right: '2px',
              fontSize: '0.7rem',
              minWidth: '1.35rem'
            }}
          >
            {noLeidas > 99 ? '99+' : noLeidas}
          </span>
        )}
      </button>

      {abierto && (
        <div
          id="panel-notificaciones"
          className="dropdown-menu dropdown-menu-end show shadow border-0 p-3"
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            left: 'auto',
            width: 'min(360px, calc(100vw - 32px))',
            maxHeight: '70vh',
            overflowY: 'auto',
            zIndex: 1050
          }}
        >
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-bold mb-0 text-dark">
              🔔 Notificaciones
            </h6>

            <button
              type="button"
              className="btn-close"
              aria-label="Cerrar notificaciones"
              onClick={() => setAbierto(false)}
            />
          </div>

          <p className="text-muted small mb-2">
            {noLeidas === 0
              ? 'No tienes avisos pendientes.'
              : `${noLeidas} notificación(es) sin leer.`}
          </p>

          {error && (
            <div className="alert alert-warning small py-2">
              {error}
            </div>
          )}

          {cargando && (
            <p className="text-muted small">
              Cargando notificaciones...
            </p>
          )}

          {!cargando && notificaciones.length === 0 && (
            <p className="text-muted small text-center py-3">
              Todavía no tienes notificaciones.
            </p>
          )}

          {notificaciones.map(notificacion => (
            <div
              key={notificacion.id}
              className={`border rounded p-3 mb-2 ${
                !notificacion.leida
                  ? 'bg-primary bg-opacity-10 border-primary'
                  : 'bg-light'
              }`}
            >
              <div className="d-flex justify-content-between align-items-start gap-2">
                <strong className="text-dark small">
                  {notificacion.titulo}
                </strong>

                {!notificacion.leida && (
                  <span
                    className="badge bg-primary"
                    style={{ fontSize: '0.65rem' }}
                  >
                    Nueva
                  </span>
                )}
              </div>

              <p className="text-muted small my-2 text-break">
                {notificacion.mensaje}
              </p>

              <small className="text-muted d-block mb-2">
                {mostrarFecha(notificacion.creadaEn)}
              </small>

              {notificacion.citaId !== null && (
                <Link
                  to="/citas"
                  className="small d-block mb-2"
                  onClick={() => setAbierto(false)}
                >
                  Ver mis citas
                </Link>
              )}

              <div className="d-flex flex-wrap gap-2">
                {!notificacion.leida && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    disabled={accionId !== null}
                    onClick={() =>
                      void marcarLeida(notificacion.id)
                    }
                  >
                    Marcar como leída
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  disabled={accionId !== null}
                  onClick={() =>
                    void eliminarNotificacion(notificacion.id)
                  }
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            className="btn btn-outline-secondary btn-sm w-100 mt-2"
            onClick={() => void cargarNotificaciones()}
          >
            Actualizar notificaciones
          </button>
        </div>
      )}
    </li>
  );
};