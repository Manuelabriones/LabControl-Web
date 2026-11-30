# LabControl-Web

Sistema web para la administración y control de laboratorios de cómputo de la **Universidad Tecnológica El Retoño (UTR)**.

LabControl permite gestionar laboratorios, computadoras, periféricos y asignaciones de equipos mediante una interfaz web moderna, organizada y adaptable.

## Aplicación en producción

**URL pública:** https://lab-control-web.vercel.app/

**Repositorio:** https://github.com/Manuelabriones/LabControl-Web

**API REST:** https://proyecto-idgs9-v1.onrender.com

La aplicación web se encuentra desplegada en producción mediante **Vercel**, utilizando la rama `main` del repositorio de GitHub.

## Descripción del proyecto

LabControl-Web es una aplicación SPA (Single Page Application) desarrollada con React y Vite. Consume una API REST compartida con la aplicación móvil del proyecto LabControl.

El sistema cuenta con funcionalidades para usuarios y administradores, facilitando la gestión, asignación y supervisión de los recursos tecnológicos de los laboratorios.

## Funcionalidades principales

### Usuarios

- Inicio de sesión y registro.
- Visualización de laboratorios disponibles.
- Consulta de computadoras y sus estados.
- Identificación de equipos disponibles, ocupados y en mantenimiento.
- Asignación de equipos.
- Consulta y liberación de sesiones activas.
- Administración del perfil de usuario.

### Administradores

- Panel principal de administración.
- Visualización de estadísticas generales.
- Gestión y registro de computadoras.
- Gestión y registro de periféricos.
- Supervisión de asignaciones.
- Gestión de usuarios.
- Administración de roles y estados de usuarios.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| React 19 | Desarrollo de interfaces |
| Vite 8 | Desarrollo y compilación |
| JavaScript | Lógica de la aplicación |
| React Router 7 | Navegación entre páginas |
| Lucide React | Iconografía |
| CSS3 | Diseño y estilos |
| REST API | Comunicación con el backend |
| JWT | Autenticación y protección de sesiones |
| Git y GitHub | Control de versiones |
| Vercel | Despliegue de producción |
| Render | Alojamiento de la API REST |

## Arquitectura de seguridad

La comunicación entre LabControl-Web y la API REST utiliza dos cabeceras:

- **x-api-token:** identifica al equipo y permite validar el acceso de la aplicación a la API.
- **Authorization: Bearer:** transporta el JWT correspondiente al usuario autenticado.

El token JWT se obtiene durante el inicio de sesión y se utiliza en las solicitudes que requieren autenticación.

La aplicación utiliza `sessionStorage` para conservar el token de sesión del usuario durante la navegación.

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js
- npm
- Git

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/Manuelabriones/LabControl-Web.git
```

### 2. Entrar al directorio

```bash
cd LabControl-Web
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
VITE_API_URL=https://proyecto-idgs9-v1.onrender.com
VITE_API_APP_TOKEN=TU_TOKEN_DE_APLICACION
```

**Importante:** sustituir `TU_TOKEN_DE_APLICACION` por el valor correspondiente proporcionado para la API. No compartir credenciales reales ni subir el archivo `.env` al repositorio.

### 5. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:5173/
```

## Scripts disponibles

### Servidor de desarrollo

```bash
npm run dev
```

Inicia el servidor local de Vite.

### Compilación de producción

```bash
npm run build
```

Genera los archivos optimizados de producción en el directorio `dist/`.

### Revisión estática del código

```bash
npm run lint
```

Ejecuta la revisión estática del código.

### Vista previa de producción

```bash
npm run preview
```

Permite visualizar localmente la versión compilada.

## Estructura general del proyecto

```text
LabControl-Web/
├── public/
│
├── src/
│   ├── components/
│   │   ├── AdminRoute.jsx
│   │   ├── AuthIllustration.jsx
│   │   ├── MainLayout.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── Sidebar.jsx
│   │
│   ├── config/
│   │   └── env.js
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Assignments.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── Laboratories.jsx
│   │   ├── Login.jsx
│   │   ├── Profile.jsx
│   │   ├── Register.jsx
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── AssignmentMonitor.jsx
│   │       ├── Computers.jsx
│   │       ├── Peripherals.jsx
│   │       └── UserManagement.jsx
│   │
│   ├── services/
│   │   ├── adminService.js
│   │   ├── api.js
│   │   └── authService.js
│   │
│   ├── styles/
│   │   ├── admin/
│   │   ├── assignments.css
│   │   ├── auth.css
│   │   ├── dashboard.css
│   │   ├── laboratories.css
│   │   └── profile.css
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Despliegue en Vercel

LabControl-Web se encuentra desplegado en Vercel.

Configuración utilizada:

| Configuración | Valor |
|---|---|
| Repositorio | Manuelabriones/LabControl-Web |
| Rama de producción | `main` |
| Framework | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Variables de entorno | `VITE_API_URL` y `VITE_API_APP_TOKEN` |

Las variables de entorno se configuran desde el panel de Vercel, sin necesidad de publicar el archivo `.env` local.

### Actualización del despliegue

Cuando se integran y publican nuevos cambios en la rama `main`, Vercel puede generar automáticamente una nueva implementación de producción.

## Control de versiones

El proyecto utiliza Git y GitHub para administrar el código fuente mediante ramas de trabajo.

Ramas principales:

- `main`: versión estable y publicada en producción.
- `develop`: integración y validación de funcionalidades.
- `feature/*`: desarrollo de funcionalidades específicas.
- `backup/pre-organizacion`: respaldo de la versión previa a la organización de ramas.

## Proyecto académico

**Universidad:** Universidad Tecnológica El Retoño (UTR).

**Carrera:** Ingeniería en Desarrollo y Gestión de Software.

**Proyecto:** LabControl.

**Aplicación:** LabControl-Web.

**Tipo de aplicación:** SPA (Single Page Application).

**Despliegue:** Vercel.

**Backend:** API REST desplegada en Render.

---

Desarrollado como parte del proyecto académico LabControl.