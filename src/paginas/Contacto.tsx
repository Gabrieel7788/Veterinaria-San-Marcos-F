
import { useState } from 'react';

import { GrupoInput } from '../componentes/moleculas/GrupoInput';
import { Boton } from '../componentes/atomos/Boton';
import { validarCorreo } from '../utilidades/validaciones';
import { MapaClinica } from '../componentes/organismos/MapaClinica';


export const Contacto = () => {

  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    comentario: ''
  });

  const [errores, setErrores] =
    useState<Record<string, string>>({});

  const manejarCambio = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  
const validar = () => {

  const e: Record<string, string> = {};

  const nombre = formData.nombre.trim();
  const correo = formData.correo.trim();
  const comentario = formData.comentario.trim();

  if (!nombre) {
    e.nombre = 'El nombre es obligatorio.';
  } else if (nombre.length > 100) {
    e.nombre = 'Máximo 100 caracteres.';
  }

  // El correo sigue siendo opcional
  if (correo) {
    if (correo.length > 100) {
      e.correo = 'Máximo 100 caracteres.';
    } else if (!validarCorreo(correo)) {
      e.correo = 'Formato de correo inválido.';
    }
  }

  if (!comentario) {
    e.comentario = 'El comentario es obligatorio.';
  } else if (comentario.length > 500) {
    e.comentario = 'Máximo 500 caracteres.';
  }

  setErrores(e);
  return Object.keys(e).length === 0;
};


  const manejarEnvio = (e: React.FormEvent) => {

    e.preventDefault();

    if (validar()) {
      alert('Mensaje enviado correctamente');

      setFormData({
        nombre: '',
        correo: '',
        comentario: ''
      });
    }
  };

  return (
    <div className="container py-4">

      <div className="row justify-content-center mb-4">

        <div
          data-testid="contenedor-responsivo"
          className="col-12 col-md-8 col-lg-6"
        >

          <div className="card shadow-sm border-0 bg-light p-4">

            <h2 className="text-primary mb-4 text-center">
              Contáctanos
            </h2>

            <form onSubmit={manejarEnvio}>

              <GrupoInput
                label="Nombre completo"
                name="nombre"
                maxLength={100}
                value={formData.nombre}
                onChange={manejarCambio}
                mensajeError={errores.nombre}
              />

              <GrupoInput
                label="Correo electrónico (Opcional)"
                name="correo"
                type="email"
                maxLength={100}
                value={formData.correo}
                onChange={manejarCambio}
                mensajeError={errores.correo}
              />

              <div className="mb-3">

                <label
                  htmlFor="comentario"
                  className="form-label fw-bold"
                >
                  Comentario o Mensaje
                </label>

                <textarea
                id="comentario"
                  className={`form-control ${
                    errores.comentario
                      ? 'is-invalid'
                      : ''
                  }`}
                  name="comentario"
                  rows={4}
                  maxLength={500}
                  value={formData.comentario}
                  onChange={manejarCambio}
                />

                {errores.comentario && (
                  <div className="invalid-feedback d-block">
                    {errores.comentario}
                  </div>
                )}

                <div className="form-text text-end">
                  {formData.comentario.length}/500
                </div>

              </div>

              <Boton
                type="submit"
                texto="Enviar Mensaje"
                className="w-100"
              />

            </form>
          </div>
        </div>
      </div>

      {/* Mapa interactivo debajo del formulario */}
      <div className="row justify-content-center">

        <div className="col-12 col-lg-10">
          <MapaClinica />
        </div>

      </div>

    </div>
  );
};
