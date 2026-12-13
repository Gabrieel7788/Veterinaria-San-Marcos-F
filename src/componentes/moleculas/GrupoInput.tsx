import { useId } from 'react';
import { Input } from '../atomos/Input';

interface PropsGrupoInput
  extends React.InputHTMLAttributes<HTMLInputElement | HTMLSelectElement> {
  label: string;
  mensajeError?: string;
  esSelect?: boolean;
  opciones?: { valor: string; texto: string }[];
}

export const GrupoInput = ({
  label,
  mensajeError,
  esSelect,
  opciones,
  ...props
}: PropsGrupoInput) => {

  const idGenerado = useId();
  const idCampo = props.id || idGenerado;
  const idError = `${idCampo}-error`;

  return (
    <div className="mb-3">

      <label
        htmlFor={idCampo}
        className="form-label fw-bold"
      >
        {label}
      </label>

      {esSelect && opciones ? (
        <Input
          {...props}
          id={idCampo}
          esSelect
          tieneError={!!mensajeError}
          aria-invalid={!!mensajeError}
          aria-describedby={mensajeError ? idError : undefined}
        >
          <option value="">Seleccione una opción...</option>

          {opciones.map(opc => (
            <option key={opc.valor} value={opc.valor}>
              {opc.texto}
            </option>
          ))}
        </Input>
      ) : (
        <Input
          {...props}
          id={idCampo}
          tieneError={!!mensajeError}
          aria-invalid={!!mensajeError}
          aria-describedby={mensajeError ? idError : undefined}
        />
      )}

      {mensajeError && (
        <div
          id={idError}
          className="invalid-feedback d-block"
        >
          {mensajeError}
        </div>
      )}

    </div>
  );
};
