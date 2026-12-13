import examenImg from '../img/examenperrito.jpg';

export const Nosotros = () => {
  return (
    <div className="container mt-4">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h2 className="text-primary fw-bold mb-4">Sobre Veterinaria San Marcos</h2>
          <p className="lead">
  Veterinaria San Marcos es una clínica orientada al
  cuidado integral de las mascotas, con ubicación de
  referencia en Rancagua, Chile.
</p>
          <p>
            Nuestro equipo está conformado por profesionales apasionados por el bienestar animal. 
            Atendemos perros, gatos y animales exóticos, ofreciendo servicios de consulta general, 
            vacunación, cirugía menor y más.
          </p>
          <div className="alert alert-info mt-4">
            <strong>Equipo Desarrollador:</strong>
            <ul className="mb-0 mt-2">
              <li>Gabriel Castro Pérez / JEFE </li>
            </ul>
          </div>
        </div>
        <div className="col-md-6 text-center">
          <img 
            src={examenImg}
            alt="Veterinario examinando un perro" 
            className="img-fluid rounded shadow"
          />
        </div>
      </div>
    </div>
  );
};