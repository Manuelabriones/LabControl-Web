# LabControl-Web

Sistema web para la administración y control de laboratorios de cómputo de la **Universidad Tecnológica El Retoño (UTR)**.

LabControl permite gestionar laboratorios, computadoras, periféricos y asignaciones de equipos mediante una interfaz web moderna, organizada y adaptable.

## Descripción del proyecto

LabControl-Web es una aplicación SPA (Single Page Application) desarrollada con React y Vite. Consume una API REST compartida con la aplicación móvil del proyecto LabControl.

El sistema cuenta con funcionalidades para usuarios y administradores, facilitando la gestión y supervisión de los recursos tecnológicos de los laboratorios.

## Funcionalidades principales

### Usuarios
- Inicio de sesión y registro.
- Visualización de laboratorios disponibles.
- Consulta de computadoras y su estado.
- Asignación de equipos.
- Consulta y liberación de sesiones activas.
- Administración del perfil de usuario.

### Administradores
- Panel principal de administración.
- Gestión de computadoras.
- Gestión de periféricos.
- Supervisión de asignaciones.
- Gestión de usuarios.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| React | Desarrollo de interfaces |
| Vite | Herramienta de desarrollo y compilación |
| JavaScript | Lógica de la aplicación |
| React Router | Navegación entre páginas |
| Lucide React | Iconografía |
| CSS3 | Diseño y estilos |
| REST API | Comunicación con el backend |
| JWT | Autenticación y protección de sesiones |

## Requisitos previos

- Node.js
- npm
- Git

## Instalación

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Manuelabriones/LabControl-Web.git
   ```

2. Entrar al directorio:

   ```bash
   cd LabControl-Web
   ```

3. Instalar dependencias:

   ```bash
   npm install
   ```

4. Configurar las variables de entorno necesarias en un archivo `.env`.

5. Ejecutar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

## Scripts disponibles

```bash
npm run dev
```
Inicia el servidor de desarrollo.

```bash
npm run build
```
Genera la versión de producción.

```bash
npm run lint
```
Ejecuta la revisión estática del código.

```bash
npm run preview
```
Permite visualizar la compilación de producción.

## Estructura general

```text
LabControl-Web/
├── public/
├── src/
│   ├── components/
│   ├── config/
│   ├── context/
│   ├── pages/
│   ├── services/
│   └── styles/
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Proyecto académico

**Universidad:** Universidad Tecnológica El Retoño (UTR)

**Carrera:** Ingeniería en Desarrollo y Gestión de Software

**Proyecto:** LabControl

**Aplicación:** Web

---

Desarrollado como parte del proyecto académico LabControl.