# Administración Dental - Clínica "Sonrisa"

Sistema web para la administración de consultas dentales con operaciones CRUD completas.

## Tecnologías

- **Backend:** Node.js + Express
- **Frontend:** React (build estático servido por Express)
- **Base de Datos:** MySQL
- **API:** RESTful

## Estructura del Proyecto

```
AdministracionDental/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── consultas.js
│   ├── routes/
│   │   └── routes.js
│   ├── scripts/
│   │   ├── setup-db.js
│   │   └── setup-db.sql
│   ├── server.js
│   └── .env
├── frontend/
│   ├── build/
│   ├── public/
│   └── src/
│       ├── App.js
│       ├── App.css
│       └── index.js
├── package.json
└── README.md
```

## Base de Datos

```sql
CREATE TABLE consultas (
    claveconsulta VARCHAR(10) PRIMARY KEY,
    nombre VARCHAR(30) NOT NULL,
    apellidopa VARCHAR(30) NOT NULL,
    apellidoma VARCHAR(30) NOT NULL,
    telefono VARCHAR(15),
    fecha VARCHAR(10),
    hora VARCHAR(5),
    motivo VARCHAR(80),
    doctor VARCHAR(80),
    estado VARCHAR(20) DEFAULT 'Programada'
);
```

## Instalación

### 1. Instalar dependencias

```bash
# Instalar dependencias del backend
cd backend
npm install

# Instalar dependencias del frontend (solo si necesitas modificar)
cd ../frontend
npm install
npm run build
```

### 2. Configurar la base de datos

Edita el archivo `backend/.env` con tus credenciales de MySQL:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=consultas_dentales
PORT=3000
```

Luego ejecuta el script de configuración:

```bash
cd backend
node scripts/setup-db.js
```

### 3. Iniciar el servidor

```bash
# Desde la carpeta raíz del proyecto
cd backend
node server.js
```

### 4. Abrir en el navegador

Accede a: `http://localhost:3000`

## API REST

| Método  | Ruta                      | Descripción            |
|---------|---------------------------|------------------------|
| GET     | /api/consultas            | Obtener todas las consultas |
| GET     | /api/consultas/:clave     | Obtener una consulta por clave |
| POST    | /api/consultas            | Crear una nueva consulta |
| PUT     | /api/consultas/:clave     | Actualizar una consulta |
| DELETE  | /api/consultas/:clave     | Eliminar una consulta |

## Funcionalidades

- **Registrar:** Agregar una nueva consulta dental al sistema.
- **Consultar:** Buscar una consulta por clave o listar todas.
- **Actualizar:** Modificar los datos de una consulta existente.
- **Eliminar:** Remover una consulta del sistema con confirmación.

## Operador (Caso de Uso)

El encargado del sistema puede:
- Registrar Paciente/Cita
- Consultar Paciente/Cita
- Actualizar Datos
- Eliminar Registro
