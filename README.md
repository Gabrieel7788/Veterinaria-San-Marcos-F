# Veterinaria San Marcos — Frontend

Proyecto desarrollado para la **Evaluación Final Transversal (EFT)** de la asignatura **Desarrollo Fullstack II (DSY1104)** de Duoc UC.

## Descripción del proyecto

Veterinaria San Marcos es una aplicación web para administrar mascotas, citas veterinarias, fichas clínicas, usuarios y servicios veterinarios.

El frontend está desarrollado con **React, TypeScript, Vite, React Router y Bootstrap**, y se comunica mediante APIs REST con cinco microservicios desarrollados en Java y Spring Boot.

## Funcionalidades principales

### Dueño de mascota

- Registro e inicio de sesión.
- Registro y administración de mascotas.
- Consulta del historial clínico y recordatorios.
- Solicitud y seguimiento de citas veterinarias.
- Aceptación de propuestas de nuevos horarios.
- Consulta de notificaciones de citas.
- Marcado como leído y eliminación de notificaciones.

### Recepcionista

- Visualización de solicitudes de citas.
- Confirmación de citas veterinarias.
- Propuesta de horarios alternativos.
- Consulta y actualización de fichas clínicas.
- Registro de atenciones veterinarias.

### Administrador

- Administración de usuarios y roles.
- Creación y modificación de cuentas.
- Activación y desactivación de usuarios.
- Administración de servicios veterinarios.
- Modificación de precios y disponibilidad.
- Consulta de reportes clínicos.
- Acceso a las funciones autorizadas de gestión.

### Visitantes

- Página de inicio.
- Catálogo de servicios veterinarios.
- Información sobre la clínica.
- Novedades.
- Página de contacto y ubicación referencial.

## Arquitectura

La aplicación utiliza cinco microservicios independientes:

| Microservicio | Puerto | Función |
|---|---|---|
| usuarios-service | 8080 | Autenticación JWT y usuarios |
| mascotas-service | 8081 | Mascotas e historial clínico |
| citas-service | 8082 | Solicitudes y gestión de citas |
| catalogo-service | 8083 | Catálogo de servicios veterinarios |
| notificaciones-service | 8084 | Notificaciones internas |

Cada microservicio utiliza su propia base de datos MySQL y migraciones Flyway.

Las notificaciones se generan automáticamente cuando Recepción confirma una cita o propone otro horario. El dueño puede consultarlas desde la campanita de notificaciones.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- Bootstrap
- JavaScript
- Vitest
- React Testing Library
- APIs REST
- JWT

## Requisitos de ejecución

- Node.js y npm compatibles con el proyecto.
- Navegador web actualizado.
- Microservicios Spring Boot en ejecución.
- MySQL disponible para las operaciones que requieren persistencia.

## Ejecución local

**1. Clonar el repositorio:**

`git clone https://github.com/Gabrieel7788/Veterinaria-San-Marcos-F.git`

**2. Entrar a la carpeta:**

`cd Veterinaria-San-Marcos-F`

**3. Instalar dependencias:**

`npm ci`

**4. Iniciar el frontend:**

`npm run dev`

La aplicación estará disponible en:

**http://localhost:5173**

Para generar una versión compilada:

`npm run build`

Los archivos se guardan en la carpeta `dist`.

## Seguridad

La aplicación utiliza tokens JWT para autenticar las solicitudes a los microservicios.

Las rutas y menús se adaptan al rol del usuario:

- ADMINISTRADOR
- RECEPCIONISTA
- DUENO_MASCOTA

El frontend restringe la navegación según el perfil, mientras que el backend valida los permisos de las operaciones protegidas.

## Pruebas unitarias

Se implementaron **15 pruebas automatizadas**, organizadas en tres archivos:

| Archivo | Pruebas |
|---|---|
| crudYFiltros.test.ts | 6 |
| ComponentesUI.test.tsx | 4 |
| eventos.test.tsx | 5 |
| **Total** | **15** |

Para ejecutar las pruebas:

`npx vitest run`

**Resultado de la ejecución final: 15 pruebas aprobadas, 0 fallidas.**

Este resultado corresponde a los casos ejecutados y no representa un porcentaje de cobertura total del código.

## Documentación

El proyecto cuenta con los siguientes documentos para la Evaluación Final Transversal:

- Especificación de Requisitos de Software (ERS).
- Manual de usuario.
- Documentación de APIs.
- Documento de APIs e Integración.
- Documento de cobertura del testing.

## Repositorios

**Frontend:**  
https://github.com/Gabrieel7788/Veterinaria-San-Marcos-F

**Backend:**  
https://github.com/Gabrieel7788/Veterinaria-San-Marcos-Backend

## Alcance

Este proyecto fue desarrollado con fines académicos. No incorpora compras ni pagos en línea. Las notificaciones implementadas son internas y no realizan envíos por correo electrónico o SMS.
