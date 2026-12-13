import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

const API = 'http://localhost:8083/api/admin/servicios';

interface ServicioApi {
  id: number;
  codigo: string | null;
  nombre: string;
  descripcion: string;
  categoria: string;
  especie: string | null;
  precio: number;
  duracionMinutos: number;
  observaciones: string | null;
  imagenUrl: string | null;
  activo: boolean;
}

interface DatosFormulario {
  codigo: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  especie: string;
  precio: string;
  duracionMinutos: string;
  observaciones: string;
  imagenUrl: string;
}

const formularioVacio: DatosFormulario = {
  codigo: '',
  nombre: '',
  descripcion: '',
  categoria: '',
  especie: '',
  precio: '',
  duracionMinutos: '',
  observaciones: '',
  imagenUrl: ''
};

async function peticionAdmin(
  url: string,
  opciones: RequestInit = {}
): Promise<Response> {
  const token = sessionStorage.getItem('tokenVet');

  if (!token) {
    throw new Error('Debes iniciar sesión nuevamente.');
  }

  const respuesta = await fetch(url, {
    ...opciones,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  if (!respuesta.ok) {
    const mensajes: Record<number, string> = {
      400: 'Revisa los datos ingresados.',
      401: 'Tu sesión venció. Inicia sesión nuevamente.',
      403: 'No tienes permisos de administrador.',
      404: 'El servicio no fue encontrado.',
      409: 'Ya existe un servicio con ese nombre o código.'
    };

    throw new Error(
      mensajes[respuesta.status] ||
      `Error del servidor (${respuesta.status}).`
    );
  }

  return respuesta;
}

export const AdministracionCatalogo = () => {
  const [servicios, setServicios] = useState<ServicioApi[]>([]);
  const [formulario, setFormulario] =
    useState<DatosFormulario>(formularioVacio);

  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const cargar = async () => {
      setCargando(true);
      setError('');

      try {
        const respuesta = await peticionAdmin(API, {
          signal: controller.signal
        });

        const datos: ServicioApi[] = await respuesta.json();

        if (!Array.isArray(datos)) {
          throw new Error('Respuesta inválida del catálogo.');
        }

        if (!controller.signal.aborted) {
          setServicios(datos);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudieron cargar los servicios.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    };

    void cargar();
    return () => controller.abort();
  }, [recarga]);

  const cambiar = (campo: keyof DatosFormulario, valor: string) => {
    setFormulario(anterior => ({
      ...anterior,
      [campo]: valor
    }));
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setFormulario({ ...formularioVacio });
  };

  const editar = (servicio: ServicioApi) => {
    setEditandoId(servicio.id);

    setFormulario({
      codigo: servicio.codigo ?? '',
      nombre: servicio.nombre,
      descripcion: servicio.descripcion,
      categoria: servicio.categoria,
      especie: servicio.especie ?? '',
      precio: String(servicio.precio),
      duracionMinutos: String(servicio.duracionMinutos),
      observaciones: servicio.observaciones ?? '',
      imagenUrl: servicio.imagenUrl ?? ''
    });

    setError('');
    setMensaje('');
  };

  const guardar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    if (guardando) return;

    setGuardando(true);
    setError('');
    setMensaje('');

    try {
      const precio = Number(formulario.precio);
      const duracion = Number(formulario.duracionMinutos);

      if (
        !Number.isFinite(precio) ||
        precio < 0 ||
        precio > 99999999.99 ||
        Math.round(precio * 100) !== precio * 100 ||
        !Number.isInteger(duracion) ||
        duracion <= 0
      ) {
        throw new Error('Revisa el precio y la duración.');
      }

      const datos = {
        codigo: formulario.codigo.trim(),
        nombre: formulario.nombre.trim(),
        descripcion: formulario.descripcion.trim(),
        categoria: formulario.categoria.trim(),
        especie: formulario.especie.trim() || null,
        precio,
        duracionMinutos: duracion,
        observaciones: formulario.observaciones.trim() || null,
        imagenUrl: formulario.imagenUrl.trim() || null
      };

      const esEdicion = editandoId !== null;

      await peticionAdmin(
        esEdicion ? `${API}/${editandoId}` : API,
        {
          method: esEdicion ? 'PUT' : 'POST',
          body: JSON.stringify(datos)
        }
      );

      cancelarEdicion();

      setMensaje(
        esEdicion
          ? 'Servicio actualizado correctamente.'
          : 'Servicio creado correctamente.'
      );

      setRecarga(anterior => anterior + 1);

    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error al guardar.'
      );
    } finally {
      setGuardando(false);
    }
  };

  const cambiarEstado = async (
    servicio: ServicioApi,
    eliminar = false
  ) => {
    const accion = eliminar
      ? 'eliminar lógicamente'
      : servicio.activo ? 'desactivar' : 'activar';

    if (!window.confirm(
      `¿Deseas ${accion} "${servicio.nombre}"?`
    )) return;

    setGuardando(true);
    setError('');
    setMensaje('');

    try {
      await peticionAdmin(
        eliminar
          ? `${API}/${servicio.id}`
          : `${API}/${servicio.id}/estado`,
        {
          method: eliminar ? 'DELETE' : 'PATCH',
          ...(eliminar ? {} : {
            body: JSON.stringify({ activo: !servicio.activo })
          })
        }
      );

      setMensaje('Estado del servicio actualizado.');
      setRecarga(anterior => anterior + 1);

    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error al actualizar.'
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div>
      <h4 className="text-center fw-semibold mb-2">
        Administración de servicios
      </h4>

      <p className="text-muted text-center mb-4">
        Gestiona los servicios veterinarios, sus precios
        y su disponibilidad en el catálogo.
      </p>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {mensaje && (
        <div className="alert alert-success">{mensaje}</div>
      )}

      <form
        onSubmit={guardar}
        className="card border-0 shadow-sm p-3 p-md-4 mb-4 text-start"
      >
        <h5 className="mb-3 fw-semibold text-primary">
          {editandoId === null ? 'Nuevo servicio' : 'Editar servicio'}
        </h5>

        <div className="row g-3">

          <div className="col-md-3">
            <label className="form-label">Código</label>
            <input
              className="form-control"
              value={formulario.codigo}
              maxLength={20}
              required
              onChange={e => cambiar('codigo', e.target.value)}
            />
          </div>

          <div className="col-md-5">
            <label className="form-label">Nombre</label>
            <input
              className="form-control"
              value={formulario.nombre}
              maxLength={150}
              required
              onChange={e => cambiar('nombre', e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Categoría</label>
            <select
              className="form-select"
              value={formulario.categoria}
              required
              onChange={e => cambiar('categoria', e.target.value)}
            >
              <option value="">Seleccionar</option>
              {[
                'Consultas', 'Vacunación', 'Cirugía',
                'Exámenes', 'Otros'
              ].map(categoria => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-12">
            <label className="form-label">Descripción</label>
            <textarea
              className="form-control"
              value={formulario.descripcion}
              required
              rows={2}
              onChange={e => cambiar('descripcion', e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Especie</label>
            <input
              className="form-control"
              value={formulario.especie}
              maxLength={100}
              placeholder="Perro / Gato"
              onChange={e => cambiar('especie', e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Precio ($)</label>
            <input
              type="number"
              className="form-control"
              value={formulario.precio}
              min={0}
              max={99999999.99}
              step="0.01"
              required
              onChange={e => cambiar('precio', e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Duración (minutos)</label>
            <input
              type="number"
              className="form-control"
              value={formulario.duracionMinutos}
              min={1}
              step={1}
              required
              onChange={e => cambiar('duracionMinutos', e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Observaciones</label>
            <input
              className="form-control"
              value={formulario.observaciones}
              onChange={e => cambiar('observaciones', e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">URL de imagen (opcional)</label>
            <input
              className="form-control"
              value={formulario.imagenUrl}
              maxLength={500}
              onChange={e => cambiar('imagenUrl', e.target.value)}
            />
          </div>

        </div>

        <div className="d-flex gap-2 mt-3">
          <button
            type="submit"
            className="btn btn-success"
            disabled={guardando}
          >
            {guardando ? 'Guardando...' : 'Guardar servicio'}
          </button>

          {editandoId !== null && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelarEdicion}
              disabled={guardando}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle text-start">
          <thead className="table-dark">
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {servicios.map(servicio => (
              <tr key={servicio.id}>
                <td>{servicio.codigo ?? 'Sin código'}</td>
                <td>{servicio.nombre}</td>
                <td>{servicio.categoria}</td>
                <td>
                  ${Number(servicio.precio).toLocaleString('es-CL')}
                </td>
                <td>
                  <span className={
                    `badge ${servicio.activo ? 'bg-success' : 'bg-secondary'}`
                  }>
                    {servicio.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td>
                  <div className="d-flex flex-wrap gap-1">
                    <button
                      className="btn btn-warning btn-sm"
                      disabled={guardando}
                      onClick={() => editar(servicio)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-outline-primary btn-sm"
                      disabled={guardando}
                      onClick={() => void cambiarEstado(servicio)}
                    >
                      {servicio.activo ? 'Desactivar' : 'Activar'}
                    </button>
                    {servicio.activo && (
                      <button
                        className="btn btn-outline-danger btn-sm"
                        disabled={guardando}
                        onClick={() => void cambiarEstado(servicio, true)}
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {cargando && <p>Cargando servicios...</p>}

      {!cargando && !error && servicios.length === 0 && (
        <div className="alert alert-info">
          No hay servicios registrados.
        </div>
      )}
    </div>
  );
};
