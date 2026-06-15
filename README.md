# Agendia — Gestión de Citas y Agendas

Sistema web profesional para la gestión de citas, clientes y agendas, diseñado para pequeños negocios y profesionales independientes (médicos, odontólogos, psicólogos, barberos, estilistas, etc.).

## Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React 19 + Vite 8 + Tailwind CSS 4 |
| Backend | Node.js + Express 5 |
| Base de Datos | MySQL 8+ con Sequelize ORM |
| Autenticación | JWT + bcrypt |

## Estructura del Proyecto

```
citali/
├── agendia-backend/       # API REST
│   └── src/
│       ├── config/        # Conexión BD, CORS, JWT
│       ├── controllers/   # Manejadores HTTP
│       ├── middlewares/    # Auth, roles, validación, errores
│       ├── models/        # Modelos Sequelize (7 tablas)
│       ├── routes/        # Definición de endpoints
│       ├── services/      # Lógica de negocio
│       ├── utils/         # JWT, bcrypt, respuestas
│       └── validators/    # Esquemas Joi
│
├── agendia-frontend/      # SPA React
│   └── src/
│       ├── api/           # Cliente HTTP (Axios)
│       ├── components/    # UI, layout, auth, dashboard...
│       ├── context/       # AuthContext, ToastContext
│       ├── hooks/         # Hooks personalizados
│       ├── pages/         # Páginas de la aplicación
│       ├── routes/        # React Router
│       └── utils/         # Formateo, validación Zod
│
├── schema.sql             # Esquema completo de BD
└── AGENDIA_DOCUMENTACION.md  # Documentación técnica detallada
```

## Requisitos

- Node.js 20 LTS
- MySQL 8+
- npm

## Instalación y Ejecución

### 1. Base de Datos

```bash
mysql -u root -p < schema.sql
```

### 2. Backend

```bash
cd agendia-backend
cp .env.example .env   # Configurar credenciales MySQL
npm install
npm run dev            # http://localhost:3000
```

### 3. Frontend

```bash
cd agendia-frontend
npm install
npm run dev            # http://localhost:5173
```

### 4. Acceso

Usuario demo: `admin@agendia.com` / `admin`

## API Endpoints

| Módulo | Endpoints |
|--------|-----------|
| Auth | `POST /api/auth/login`, `GET /api/auth/me`, `PATCH /api/auth/change-password` |
| Usuarios | CRUD `/api/usuarios` (solo admin) |
| Profesionales | CRUD `/api/profesionales` + disponibilidad |
| Clientes | CRUD `/api/clientes` + historial |
| Citas | CRUD `/api/citas` + cambio de estado |
| Calendario | Disponibilidad por profesional y fecha |
| Dashboard | Resumen, citas del día, estadísticas semanales |
| Reportes | Citas por fecha, por profesional, clientes atendidos |

## Estado del Proyecto

En desarrollo activo.
