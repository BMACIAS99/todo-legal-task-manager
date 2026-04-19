# Todo Legal - Task Management System

Prueba técnica para el rol de Full-Stack Developer en Todo Legal.

> [!NOTE]
> **Arquitectura del Proyecto:** Este repositorio funciona como un **Monorepo** que contiene tanto el Frontend como el Backend, para ejecutarse con un solo comando mediante Docker Compose.

## Stack Tecnológico

- **Frontend:** Vue 3 (Composition API), TypeScript, Pinia, Vue Router, TailwindCSS.
- **Backend:** Python 3.14, Flask, SQLAlchemy, Marshmallow (DTOs), JWT-Extended.
- **Base de Datos:** PostgreSQL.
- **Orquestación:** Docker & Docker Compose.

---

> [!NOTE]
> **Opción 1:** Ejecución Rápida con Docker

> [!IMPORTANT]
> Asegúrese de tener [Docker Desktop]

### Pasos de Instalación

1. Clonar el repositorio y acceder a la carpeta raíz:

   ```bash
   git clone https://github.com/BMACIAS99/todo-legal-task-manager.git
   cd TODO-LEGAL
   ```

2. Ejecutar el comando

   ```bash
   docker-compose up --build
   ```

3. Visitar la aplicación por la url: http://localhost:5173

> [!NOTE]
> **Opción 2:** Ejucución de cada aplicación por separado

### Frontend

1. Instalar los paquetes necesarios con el comando

   ```bash
   npm install
   ```

2. Ejecutar la aplicación

   ```bash
   npm run dev
   ```

### BackEnd

> [!IMPORTANT]
> Se recomienda usar un entorno virtual para la ejecución

1. Configurar las variables de entorno para la conexión con la base de datos
2. Instalar las dependencias necesarias con el comando

   ```bash
   pip install -r requirements.txt
   ```

3. Inicializar el comando para la base de datos y creación de tablas

   ```bash
   flask db init
   flask db migrate -m "Migración inicial automática"
   flask db upgrade
   ```

4. Ejecutar el servidor

   ```bash
   flask run
   ```
