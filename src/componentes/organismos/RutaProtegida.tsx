import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface PropsRutaProtegida {
  rolesPermitidos: string[];
  children: ReactNode;
}

export const RutaProtegida = ({
  rolesPermitidos,
  children
}: PropsRutaProtegida) => {
  const token = sessionStorage.getItem('tokenVet');

  let rol = '';

  try {
    const usuario = JSON.parse(
      sessionStorage.getItem('usuarioVet') || 'null'
    );

    rol = typeof usuario?.rol === 'string'
      ? usuario.rol
      : '';
  } catch {
    rol = '';
  }

  if (!token) {
    return (
      <section className="container text-center py-5">
        <div className="alert alert-warning">
          <h2>Debes iniciar sesión</h2>
          <p>Necesitas una cuenta para acceder a esta página.</p>
          <Link to="/login" className="btn btn-primary">
            Iniciar sesión
          </Link>
        </div>
      </section>
    );
  }

  if (!rolesPermitidos.includes(rol)) {
    return (
      <section className="container text-center py-5">
        <div className="alert alert-danger" role="alert">
          <h2>Acceso denegado</h2>
          <p>No tienes permisos para acceder a esta sección.</p>
          <Link to="/" className="btn btn-primary">
            Volver al Inicio
          </Link>
        </div>
      </section>
    );
  }

  return <>{children}</>;
};
