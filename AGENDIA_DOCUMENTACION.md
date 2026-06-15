# AGENDIA — Documentación Técnica Completa

> **Versión:** 1.0.0  
> **Fecha:** Junio 2026  
> **Autor:** Arquitecto de Software Senior  
> **Estado:** Aprobado

---

## Índice

1. [Análisis del Problema](#1-análisis-del-problema)
2. [Objetivos](#2-objetivos)
3. [Alcance](#3-alcance)
4. [Requisitos Funcionales](#4-requisitos-funcionales)
5. [Requisitos No Funcionales](#5-requisitos-no-funcionales)
6. [Historias de Usuario](#6-historias-de-usuario)
7. [Casos de Uso](#7-casos-de-uso)
8. [Modelo Entidad-Relación](#8-modelo-entidad-relación)
9. [Diagrama de Base de Datos](#9-diagrama-de-base-de-datos)
10. [Arquitectura del Sistema](#10-arquitectura-del-sistema)
11. [Estructura de Carpetas Frontend](#11-estructura-de-carpetas-frontend)
12. [Estructura de Carpetas Backend](#12-estructura-de-carpetas-backend)
13. [API REST Completa](#13-api-rest-completa)
14. [Roadmap de Desarrollo por Fases](#14-roadmap-de-desarrollo-por-fases)
15. [Diseño UI/UX de Cada Pantalla](#15-diseño-uiux-de-cada-pantalla)
16. [Wireframes Descriptivos](#16-wireframes-descriptivos)
17. [Plan de Despliegue](#17-plan-de-despliegue)
18. [Buenas Prácticas de Seguridad](#18-buenas-prácticas-de-seguridad)

---

## 1. Análisis del Problema

### Contexto

Pequeños negocios y profesionales independientes (médicos, odontólogos, psicólogos, veterinarios, barberos, estilistas) carecen de una herramienta digital accesible, moderna y económica para gestionar sus citas y agendas. Actualmente muchos utilizan métodos manuales (agendas de papel, hojas de cálculo, WhatsApp) o sistemas sobredimensionados y costosos diseñados para grandes clínicas u hospitales.

### Problemas Identificados

1. **Falta de centralización:** Los datos de clientes, citas y horarios están dispersos en múltiples herramientas.
2. **Pérdida de citas:** No existen recordatorios automáticos, incrementando las inasistencias.
3. **Doble reserva:** Sin un sistema digital es fácil sobrescribir horarios.
4. **Dificultad para escalar:** Cuando el negocio crece, el método manual colapsa.
5. **Inexistencia de reportes:** No hay métricas sobre ocupación, clientes atendidos o ingresos potenciales.
6. **Nula accesibilidad remota:** La agenda no está disponible desde cualquier dispositivo.

### Oportunidad

Existe un mercado amplio de profesionales que necesitan una solución **simple, visual, responsive y asequible** que cubra exactamente sus necesidades sin complejidad innecesaria.

---

## 2. Objetivos

### Objetivo General

Desarrollar una plataforma web profesional de gestión de citas y agendas que permita a profesionales y pequeños negocios administrar clientes, horarios y citas desde una interfaz moderna, intuitiva y responsive.

### Objetivos Específicos

1. Implementar un sistema de autenticación seguro con JWT y roles (admin, profesional, recepcionista).
2. Proveer un dashboard con resumen de actividad y citas del día.
3. Permitir el registro, edición y búsqueda de clientes con historial de citas.
4. Gestionar profesionales con especialidades y horarios disponibles.
5. Implementar CRUD completo de citas con reprogramación y cancelación.
6. Desarrollar un calendario interactivo con vistas diaria, semanal y mensual.
7. Generar reportes de citas por fecha, profesional y clientes atendidos.
8. Garantizar responsive design para móvil y escritorio.

---

## 3. Alcance

### Incluye (In-Scope)

- Módulo de autenticación con login, logout y recuperación de contraseña.
- Dashboard con estadísticas básicas y citas del día.
- Módulo de clientes (CRUD + búsqueda + historial).
- Módulo de profesionales (registro, especialidades, horarios).
- Módulo de citas (crear, reprogramar, cancelar, confirmar).
- Calendario interactivo (vistas día, semana, mes).
- Módulo de reportes básicos.
- Sistema de roles y permisos.
- Diseño responsive (mobile-first).
- API REST documentada.

### Excluye (Out-of-Scope)

- Pasarela de pagos (reservado para fase 2).
- Notificaciones SMS/Email automatizadas (fase 2).
- Videoconsulta integrada (fase 3).
- App móvil nativa (fase 3).
- Multi-idioma (fase 2).
- Integración con Google Calendar / Outlook (fase 2).

---

## 4. Requisitos Funcionales

### Módulo de Autenticación (RF-01)

| ID | Requisito | Rol |
|---|---|---|
| RF-01.1 | El sistema debe permitir iniciar sesión con email y contraseña | Todos |
| RF-01.2 | El sistema debe cerrar sesión al hacer clic en "Salir" | Todos |
| RF-01.3 | El sistema debe permitir recuperar contraseña mediante email | Todos |
| RF-01.4 | El sistema debe redirigir al dashboard según el rol del usuario | Todos |
| RF-01.5 | El sistema debe bloquear el acceso a rutas no autorizadas | Todos |

### Módulo de Dashboard (RF-02)

| ID | Requisito | Rol |
|---|---|---|
| RF-02.1 | El dashboard debe mostrar el total de citas del día | Admin, Profesional |
| RF-02.2 | El dashboard debe mostrar clientes nuevos del mes | Admin |
| RF-02.3 | El dashboard debe mostrar citas pendientes por confirmar | Admin, Recepcionista |
| RF-02.4 | El dashboard debe mostrar una gráfica semanal de citas | Admin |

### Módulo de Clientes (RF-03)

| ID | Requisito | Rol |
|---|---|---|
| RF-03.1 | El sistema debe permitir registrar un nuevo cliente | Admin, Recepcionista |
| RF-03.2 | El sistema debe permitir editar datos de un cliente existente | Admin, Recepcionista |
| RF-03.3 | El sistema debe permitir buscar clientes por nombre, email o teléfono | Todos |
| RF-03.4 | El sistema debe mostrar el historial de citas de un cliente | Todos |
| RF-03.5 | El sistema debe permitir eliminar un cliente | Admin |

### Módulo de Profesionales (RF-04)

| ID | Requisito | Rol |
|---|---|---|
| RF-04.1 | El sistema debe permitir registrar un profesional asociado a un usuario | Admin |
| RF-04.2 | El sistema debe permitir asignar especialidades al profesional | Admin |
| RF-04.3 | El sistema debe permitir configurar horarios disponibles por día | Admin, Profesional |
| RF-04.4 | El sistema debe listar todos los profesionales activos | Todos |

### Módulo de Citas (RF-05)

| ID | Requisito | Rol |
|---|---|---|
| RF-05.1 | El sistema debe crear una cita seleccionando cliente, profesional, fecha y hora | Admin, Recepcionista |
| RF-05.2 | El sistema debe validar que el horario esté disponible | Admin, Recepcionista |
| RF-05.3 | El sistema debe permitir reprogramar una cita existente | Admin, Recepcionista |
| RF-05.4 | El sistema debe permitir cancelar una cita con motivo | Admin, Recepcionista |
| RF-05.5 | El sistema debe permitir confirmar asistencia del cliente | Profesional |
| RF-05.6 | El sistema debe listar citas por fecha, profesional y estado | Todos |

### Módulo de Calendario (RF-06)

| ID | Requisito | Rol |
|---|---|---|
| RF-06.1 | El sistema debe mostrar calendario en vista diaria | Todos |
| RF-06.2 | El sistema debe mostrar calendario en vista semanal | Todos |
| RF-06.3 | El sistema debe mostrar calendario en vista mensual | Todos |
| RF-06.4 | El sistema debe permitir navegar entre fechas (anterior/siguiente/hoy) | Todos |

### Módulo de Reportes (RF-07)

| ID | Requisito | Rol |
|---|---|---|
| RF-07.1 | El sistema debe generar reporte de citas por rango de fechas | Admin |
| RF-07.2 | El sistema debe generar reporte de citas por profesional | Admin |
| RF-07.3 | El sistema debe generar reporte de clientes atendidos | Admin |
| RF-07.4 | El sistema debe permitir exportar reportes a PDF o CSV | Admin |

### Módulo de Usuarios (RF-08)

| ID | Requisito | Rol |
|---|---|---|
| RF-08.1 | El sistema debe permitir crear usuarios con rol específico | Admin |
| RF-08.2 | El sistema debe permitir editar usuarios | Admin |
| RF-08.3 | El sistema debe permitir desactivar/activar usuarios | Admin |
| RF-08.4 | El sistema debe listar todos los usuarios del sistema | Admin |

---

## 5. Requisitos No Funcionales

### RNF-01: Rendimiento

- Las consultas de citas por fecha deben responder en < 500ms.
- El dashboard debe cargar en < 2s en conexiones 4G.
- La aplicación debe soportar al menos 50 usuarios concurrentes.

### RNF-02: Seguridad

- Contraseñas cifradas con bcrypt (salt rounds ≥ 10).
- Autenticación mediante JWT con expiración de 8 horas.
- Refresh token con expiración de 7 días.
- Validación de roles en cada endpoint protegido.
- Sanitización de inputs para prevenir XSS e inyección SQL.
- HTTPS obligatorio en producción.
- Headers de seguridad (Helmet).

### RNF-03: Usabilidad

- Diseño responsive compatible con móviles (320px+), tablets y escritorio.
- Interfaz intuitiva con feedback visual en cada acción.
- Carga perezosa de calendarios y listas grandes.
- Mensajes de error claros y amigables.

### RNF-04: Mantenibilidad

- Código modular con separación clara de responsabilidades.
- Backend con arquitectura MVC.
- Frontend con componentes reutilizables.
- Documentación inline del código en puntos críticos.
- ESLint y Prettier como herramientas de calidad.

### RNF-05: Disponibilidad

- Tiempo de actividad objetivo: 99.5% (salvo mantenimiento programado).
- Backup diario de base de datos.

### RNF-06: Compatibilidad

- Navegadores: Chrome, Firefox, Safari, Edge (últimas 2 versiones).
- Sin dependencia de JavaScript deshabilitado.

---

## 6. Historias de Usuario

### HU-01: Inicio de sesión

> **Como** usuario registrado,  
> **Quiero** iniciar sesión con mi email y contraseña,  
> **Para** acceder al sistema según mi rol y permisos.

**Criterios de aceptación:**
- Ingreso email y contraseña válidos → redirige al dashboard.
- Ingreso credenciales inválidas → muestra mensaje "Credenciales incorrectas".
- Intento de acceso a ruta sin autenticación → redirige al login.

### HU-02: Gestión de clientes

> **Como** recepcionista,  
> **Quiero** registrar, editar y buscar clientes fácilmente,  
> **Para** mantener actualizada la base de datos del negocio.

**Criterios de aceptación:**
- Formulario de registro con nombre, email, teléfono y notas opcionales.
- Búsqueda por nombre, email o teléfono con resultados en tiempo real.
- Al editar, los campos se precargan con datos actuales.
- Al guardar, el sistema confirma con un toast de éxito.

### HU-03: Creación de citas

> **Como** recepcionista,  
> **Quiero** crear una cita seleccionando cliente, profesional, fecha y hora,  
> **Para** agendar al cliente en el horario disponible.

**Criterios de aceptación:**
- Seleccionar cliente de una lista desplegable con búsqueda.
- Seleccionar profesional (filtra horarios disponibles).
- Seleccionar fecha (calendario visual).
- Seleccionar hora (solo horarios disponibles del profesional).
- Validación de disponibilidad en tiempo real.
- Confirmación con resumen de la cita creada.

### HU-04: Ver agenda personal

> **Como** profesional,  
> **Quiero** ver mi agenda del día con todas mis citas,  
> **Para** conocer mi jornada laboral y prepararme.

**Criterios de aceptación:**
- Al iniciar sesión, ver el dashboard con citas del día.
- Cada cita muestra: hora, cliente, servicio, estado.
- Posibilidad de cambiar a vista semanal o mensual.
- Opción de marcar cita como "confirmada" o "realizada".

### HU-05: Reportes de actividad

> **Como** administrador,  
> **Quiero** ver reportes de citas por fecha y profesional,  
> **Para** analizar el rendimiento del negocio.

**Criterios de aceptación:**
- Seleccionar rango de fechas con date picker.
- Seleccionar profesional (opcional, "todos" por defecto).
- Ver resultados en tabla y gráfica.
- Exportar a PDF o CSV.

### HU-06: Recuperación de contraseña

> **Como** usuario que olvidó su contraseña,  
> **Quiero** poder restablecerla mediante mi email,  
> **Para** recuperar el acceso al sistema.

**Criterios de aceptación:**
- Ingresar email registrado → mensaje "Revisa tu bandeja de entrada".
- Email contiene enlace con token válido por 1 hora.
- Token usado → formulario para nueva contraseña.
- Contraseña actualizada → redirige al login.

---

## 7. Casos de Uso

### Diagrama de Actores

```
         ┌──────────────────┐
         │                  │
         │   Administrador  │
         │                  │
         └────────┬─────────┘
                  │
                  │ Hereda de Profesional
                  ▼
         ┌──────────────────┐
         │                  │
         │   Profesional    │
         │                  │
         └────────┬─────────┘
                  │
                  │
                  ▼
         ┌──────────────────┐
         │                  │
         │  Recepcionista   │
         │                  │
         └──────────────────┘
```

### Casos de Uso por Actor

| Código | Nombre | Actor |
|---|---|---|
| CU-01 | Iniciar sesión | Todos |
| CU-02 | Cerrar sesión | Todos |
| CU-03 | Recuperar contraseña | Todos |
| CU-04 | Visualizar dashboard | Admin, Profesional |
| CU-05 | Gestionar usuarios (CRUD) | Admin |
| CU-06 | Gestionar profesionales (CRUD) | Admin |
| CU-07 | Gestionar clientes (CRUD) | Admin, Recepcionista |
| CU-08 | Buscar clientes | Todos |
| CU-09 | Ver historial de citas del cliente | Todos |
| CU-10 | Crear cita | Admin, Recepcionista |
| CU-11 | Reprogramar cita | Admin, Recepcionista |
| CU-12 | Cancelar cita | Admin, Recepcionista |
| CU-13 | Confirmar asistencia | Profesional |
| CU-14 | Ver agenda personal | Profesional |
| CU-15 | Configurar disponibilidad | Admin, Profesional |
| CU-16 | Ver calendario (día/semana/mes) | Todos |
| CU-17 | Generar reportes | Admin |
| CU-18 | Exportar reportes | Admin |

### Especificación de Caso de Uso (Ejemplo: CU-10)

**Nombre:** Crear cita  
**Actor:** Administrador, Recepcionista  
**Precondición:** Actor autenticado con rol admin o recepcionista  
**Flujo principal:**
1. El actor selecciona "Nueva cita" desde el dashboard o calendario.
2. El sistema muestra formulario con: cliente, profesional, fecha, hora, servicio, notas.
3. El actor ingresa o selecciona cliente (con autocompletado).
4. El actor selecciona profesional (filtra horarios).
5. El actor selecciona fecha en el date picker.
6. El sistema muestra los horarios disponibles del profesional para esa fecha.
7. El actor selecciona una hora disponible.
8. El actor ingresa notas opcionales.
9. El actor confirma la cita.
10. El sistema valida que el horario sigue disponible.
11. El sistema guarda la cita con estado "pendiente".
12. El sistema muestra mensaje de éxito.

**Flujo alterno (horario no disponible):**
- En paso 10, si el horario fue tomado entre tanto, el sistema notifica y sugiere horarios cercanos disponibles.

---

## 8. Modelo Entidad-Relación

```
┌─────────────┐     ┌─────────────────┐     ┌──────────────┐
│   Usuarios   │     │  Profesionales   │     │   Clientes    │
├─────────────┤     ├─────────────────┤     ├──────────────┤
│ id (PK)     │◄────│ usuario_id (FK)  │     │ id (PK)      │
│ nombre      │     │ id (PK)          │     │ nombre       │
│ email (UQ)  │     │ telefono         │     │ email (UQ)   │
│ password    │     │ direccion        │     │ telefono     │
│ rol (ENUM)  │     │ activo           │     │ direccion    │
│ activo      │     │ created_at       │     │ nota         │
│ created_at  │     │ updated_at       │     │ created_at   │
│ updated_at  │     └────────┬─────────┘     │ updated_at   │
└─────────────┘              │                └──────┬───────┘
       │                     │                        │
       │                     │                        │
       ▼                     ▼                        ▼
┌──────────────────────────────────────────────────────────┐
│                       Citas                               │
├──────────────────────────────────────────────────────────┤
│ id (PK)                                                   │
│ cliente_id (FK) ──────────────────────────────────────────┘
│ profesional_id (FK) ──────────────────────────────────────┘
│ usuario_id (FK) ── quien creó la cita
│ fecha_hora_inicio (DATETIME)                              │
│ fecha_hora_fin (DATETIME)                                 │
│ estado: pendiente | confirmada | realizada | cancelada    │
│ motivo_cancelacion                                        │
│ notas                                                     │
│ created_at                                                │
│ updated_at                                                │
└──────────────────────────────────────────────────────────┘
         │
         │
         ▼
┌──────────────────┐     ┌──────────────────────┐
│  Especialidades   │     │ HorarioProfesional    │
├──────────────────┤     ├──────────────────────┤
│ id (PK)          │     │ id (PK)              │
│ nombre (UQ)      │     │ profesional_id (FK)  │
│ descripcion      │     │ dia_semana (1-7)     │
│ created_at       │     │ hora_inicio (TIME)   │
└────────┬─────────┘     │ hora_fin (TIME)      │
         │               │ activo               │
         │               └──────────────────────┘
         ▼
┌──────────────────────────┐
│ ProfesionalEspecialidad   │
├──────────────────────────┤
│ profesional_id (FK)      │
│ especialidad_id (FK)     │
└──────────────────────────┘
```

### Detalle de Tablas

#### `usuarios`
| Columna | Tipo | Restricción | Descripción |
|---|---|---|---|
| id | INT UNSIGNED | PK, AUTO_INCREMENT | Identificador único |
| nombre | VARCHAR(150) | NOT NULL | Nombre completo |
| email | VARCHAR(255) | NOT NULL, UNIQUE | Correo electrónico |
| password | VARCHAR(255) | NOT NULL | Hash bcrypt |
| rol | ENUM('admin','profesional','recepcionista') | NOT NULL | Rol del usuario |
| activo | TINYINT(1) | DEFAULT 1 | Cuenta activa/inactiva |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Fecha de creación |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE | Última modificación |

#### `profesionales`
| Columna | Tipo | Restricción | Descripción |
|---|---|---|---|
| id | INT UNSIGNED | PK, AUTO_INCREMENT | Identificador único |
| usuario_id | INT UNSIGNED | FK → usuarios.id, UNIQUE | Referencia al usuario |
| telefono | VARCHAR(20) | NULL | Teléfono de contacto |
| direccion | VARCHAR(255) | NULL | Dirección del consultorio |
| activo | TINYINT(1) | DEFAULT 1 | Profesional activo |

#### `clientes`
| Columna | Tipo | Restricción | Descripción |
|---|---|---|---|
| id | INT UNSIGNED | PK, AUTO_INCREMENT | Identificador único |
| nombre | VARCHAR(150) | NOT NULL | Nombre completo |
| email | VARCHAR(255) | NULL, UNIQUE | Correo electrónico |
| telefono | VARCHAR(20) | NOT NULL | Teléfono de contacto |
| direccion | VARCHAR(255) | NULL | Dirección |
| nota | TEXT | NULL | Notas adicionales |

#### `citas`
| Columna | Tipo | Restricción | Descripción |
|---|---|---|---|
| id | INT UNSIGNED | PK, AUTO_INCREMENT | Identificador único |
| cliente_id | INT UNSIGNED | FK → clientes.id | Cliente agendado |
| profesional_id | INT UNSIGNED | FK → profesionales.id | Profesional asignado |
| usuario_id | INT UNSIGNED | FK → usuarios.id | Quien registró la cita |
| fecha_hora_inicio | DATETIME | NOT NULL | Inicio de la cita |
| fecha_hora_fin | DATETIME | NOT NULL | Fin de la cita |
| estado | ENUM('pendiente','confirmada','realizada','cancelada') | DEFAULT 'pendiente' | Estado actual |
| motivo_cancelacion | VARCHAR(255) | NULL | Razón si está cancelada |
| notas | TEXT | NULL | Notas de la cita |

#### `especialidades`
| Columna | Tipo | Restricción | Descripción |
|---|---|---|---|
| id | INT UNSIGNED | PK, AUTO_INCREMENT | Identificador |
| nombre | VARCHAR(100) | NOT NULL, UNIQUE | Nombre de la especialidad |
| descripcion | TEXT | NULL | Descripción breve |

#### `profesionales_especialidades`
| Columna | Tipo | Restricción | Descripción |
|---|---|---|---|
| profesional_id | INT UNSIGNED | FK → profesionales.id | Profesional |
| especialidad_id | INT UNSIGNED | FK → especialidades.id | Especialidad |

#### `horarios_profesionales`
| Columna | Tipo | Restricción | Descripción |
|---|---|---|---|
| id | INT UNSIGNED | PK, AUTO_INCREMENT | Identificador |
| profesional_id | INT UNSIGNED | FK → profesionales.id | Profesional |
| dia_semana | TINYINT(1) | NOT NULL, 1=Lun..7=Dom | Día de la semana |
| hora_inicio | TIME | NOT NULL | Hora de inicio |
| hora_fin | TIME | NOT NULL | Hora de fin |
| activo | TINYINT(1) | DEFAULT 1 | Disponible o no |

### Índices Recomendados

```sql
CREATE INDEX idx_citas_fecha ON citas(fecha_hora_inicio);
CREATE INDEX idx_citas_estado ON citas(estado);
CREATE INDEX idx_citas_profesional ON citas(profesional_id);
CREATE INDEX idx_citas_cliente ON citas(cliente_id);
CREATE INDEX idx_clientes_nombre ON clientes(nombre);
CREATE INDEX idx_clientes_telefono ON clientes(telefono);
```

---

## 9. Diagrama de Base de Datos

```sql
-- Esquema completo SQL

CREATE DATABASE IF NOT EXISTS agendia
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE agendia;

-- Tabla: usuarios
CREATE TABLE usuarios (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre     VARCHAR(150) NOT NULL,
  email      VARCHAR(255) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  rol        ENUM('admin','profesional','recepcionista') NOT NULL,
  activo     TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla: profesionales
CREATE TABLE profesionales (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT UNSIGNED NOT NULL UNIQUE,
  telefono   VARCHAR(20) NULL,
  direccion  VARCHAR(255) NULL,
  activo     TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabla: clientes
CREATE TABLE clientes (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre     VARCHAR(150) NOT NULL,
  email      VARCHAR(255) NULL UNIQUE,
  telefono   VARCHAR(20) NOT NULL,
  direccion  VARCHAR(255) NULL,
  nota       TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla: especialidades
CREATE TABLE especialidades (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL UNIQUE,
  descripcion TEXT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla: profesionales_especialidades
CREATE TABLE profesionales_especialidades (
  profesional_id  INT UNSIGNED NOT NULL,
  especialidad_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (profesional_id, especialidad_id),
  FOREIGN KEY (profesional_id) REFERENCES profesionales(id) ON DELETE CASCADE,
  FOREIGN KEY (especialidad_id) REFERENCES especialidades(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabla: horarios_profesionales
CREATE TABLE horarios_profesionales (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  profesional_id  INT UNSIGNED NOT NULL,
  dia_semana      TINYINT(1) NOT NULL,
  hora_inicio     TIME NOT NULL,
  hora_fin        TIME NOT NULL,
  activo          TINYINT(1) DEFAULT 1,
  FOREIGN KEY (profesional_id) REFERENCES profesionales(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabla: citas
CREATE TABLE citas (
  id                  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cliente_id          INT UNSIGNED NOT NULL,
  profesional_id      INT UNSIGNED NOT NULL,
  usuario_id          INT UNSIGNED NOT NULL,
  fecha_hora_inicio   DATETIME NOT NULL,
  fecha_hora_fin      DATETIME NOT NULL,
  estado              ENUM('pendiente','confirmada','realizada','cancelada') DEFAULT 'pendiente',
  motivo_cancelacion  VARCHAR(255) NULL,
  notas               TEXT NULL,
  created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE,
  FOREIGN KEY (profesional_id) REFERENCES profesionales(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Índices
CREATE INDEX idx_citas_fecha ON citas(fecha_hora_inicio);
CREATE INDEX idx_citas_estado ON citas(estado);
CREATE INDEX idx_citas_profesional ON citas(profesional_id);
CREATE INDEX idx_citas_cliente ON citas(cliente_id);
CREATE INDEX idx_clientes_nombre ON clientes(nombre);
CREATE INDEX idx_clientes_telefono ON clientes(telefono);
```

### Script de Seed (Admin por defecto)

```sql
-- Contraseña: Admin123! (cambiar en producción)
INSERT INTO usuarios (nombre, email, password, rol) VALUES
('Administrador', 'admin@agendia.com',
 '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36PQm4sEPhMNPfFhpYN73aO',
 'admin');
```

---

## 10. Arquitectura del Sistema

### Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENTE (Browser)                            │
│                                                                     │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────────┐    │
│  │  React + Vite   │  │  Tailwind CSS   │  │  React Router    │    │
│  │  (SPA)          │  │  (Estilos)      │  │  (Ruteo)         │    │
│  └────────┬────────┘  └─────────────────┘  └──────────────────┘    │
│           │                                                         │
│           │ Axios (HTTP)                                            │
└───────────┼─────────────────────────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    API GATEWAY / REVERSE PROXY                     │
│                 (Nginx o similar en producción)                     │
└───────────────────────────────────┬─────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    BACKEND (NODE.JS + EXPRESS)                     │
│                                                                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐ │
│  │ Middlewares  │  │  Routes     │  │ Controllers │  │ Services │ │
│  │ - Auth JWT  │──│ - /api/auth │──│ - Lógica    │──│ - Reglas │ │
│  │ - Validación│  │ - /api/users│  │   de negocio│  │   de neg. │ │
│  │ - Roles     │  │ - /api/citas│  └─────────────┘  └──────────┘ │
│  │ - Error     │  │ - ...       │                                   │
│  └─────────────┘  └─────────────┘                                   │
│                          │                                          │
│                          ▼                                          │
│                  ┌──────────────┐                                  │
│                  │   Models     │                                  │
│                  │  (Sequelize) │                                  │
│                  └──────┬───────┘                                  │
└─────────────────────────┼──────────────────────────────────────────┘
                          │
                          ▼
              ┌─────────────────────┐
              │      MySQL          │
              │   (Base de Datos)   │
              └─────────────────────┘
```

### Principios Arquitectónicos

1. **Separación de responsabilidades:** Frontend (SPA) y backend (API REST) completamente independientes.
2. **API RESTful:** Comunicación mediante JSON sobre HTTP con métodos estándar (GET, POST, PUT, PATCH, DELETE).
3. **Autenticación stateless:** JWT sin estado de sesión en servidor.
4. **Arquitectura backend en capas:**
   - **Routes:** Definición de endpoints.
   - **Middlewares:** Autenticación, autorización, validación, manejo de errores.
   - **Controllers:** Manejo de request/response.
   - **Services:** Lógica de negocio pura.
   - **Models:** Capa de datos (ORM).
5. **Frontend basado en componentes:** Cada vista es un componente o composición de componentes.

### Flujo de Datos (Ejemplo: Crear Cita)

```
Usuario (Frontend)
  → Formulario "Nueva Cita"
    → POST /api/citas (body: { cliente_id, profesional_id, fecha, hora })
      → Middleware: verificar JWT + rol (admin|recepcionista)
        → Controller: citasController.store()
          → Service: citasService.crearCita()
            → Validar disponibilidad (consultar BD)
            → Calcular fecha_hora_fin (duración por defecto 30min)
            → Model Cita.create()
            → Response: { message, cita }
              → Frontend: toast éxito, redirigir a calendario
```

---

## 11. Estructura de Carpetas Frontend

```
agendia-frontend/
│
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── .env
├── .env.example
├── .eslintrc.cjs
├── .prettierrc
│
├── public/
│   ├── favicon.ico
│   └── images/
│       ├── logo.svg
│       └── logo-white.svg
│
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    │
    ├── api/
    │   ├── axios.js              # Instancia de Axios con interceptor JWT
    │   ├── auth.api.js
    │   ├── usuarios.api.js
    │   ├── profesionales.api.js
    │   ├── clientes.api.js
    │   ├── citas.api.js
    │   ├── horarios.api.js
    │   ├── especialidades.api.js
    │   └── reportes.api.js
    │
    ├── assets/
    │   ├── images/
    │   └── icons/
    │
    ├── components/
    │   ├── ui/
    │   │   ├── Button.jsx
    │   │   ├── Input.jsx
    │   │   ├── Select.jsx
    │   │   ├── Modal.jsx
    │   │   ├── Toast.jsx
    │   │   ├── Spinner.jsx
    │   │   ├── Badge.jsx
    │   │   ├── Card.jsx
    │   │   ├── Table.jsx
    │   │   ├── Pagination.jsx
    │   │   ├── SearchInput.jsx
    │   │   └── EmptyState.jsx
    │   │
    │   ├── layout/
    │   │   ├── MainLayout.jsx       # Sidebar + Header + Content
    │   │   ├── AuthLayout.jsx       # Layout para login/recuperar
    │   │   ├── Sidebar.jsx
    │   │   ├── Header.jsx
    │   │   ├── SidebarItem.jsx
    │   │   └── Footer.jsx
    │   │
    │   ├── auth/
    │   │   ├── LoginForm.jsx
    │   │   ├── RegisterForm.jsx
    │   │   ├── ForgotPasswordForm.jsx
    │   │   └── ResetPasswordForm.jsx
    │   │
    │   ├── dashboard/
    │   │   ├── StatsCard.jsx
    │   │   ├── CitasDelDia.jsx
    │   │   ├── GraficoSemanal.jsx
    │   │   └── ProximasCitas.jsx
    │   │
    │   ├── clientes/
    │   │   ├── ClienteForm.jsx
    │   │   ├── ClienteCard.jsx
    │   │   ├── ClienteTable.jsx
    │   │   ├── ClienteHistorial.jsx
    │   │   └── BuscadorClientes.jsx
    │   │
    │   ├── profesionales/
    │   │   ├── ProfesionalForm.jsx
    │   │   ├── ProfesionalCard.jsx
    │   │   ├── ProfesionalTable.jsx
    │   │   ├── HorarioForm.jsx
    │   │   └── EspecialidadSelect.jsx
    │   │
    │   ├── citas/
    │   │   ├── CitaForm.jsx
    │   │   ├── CitaCard.jsx
    │   │   ├── CitaTable.jsx
    │   │   ├── ReprogramarModal.jsx
    │   │   ├── CancelarModal.jsx
    │   │   └── ConfirmarAsistencia.jsx
    │   │
    │   ├── calendario/
    │   │   ├── CalendarioView.jsx
    │   │   ├── VistaDiaria.jsx
    │   │   ├── VistaSemanal.jsx
    │   │   ├── VistaMensual.jsx
    │   │   ├── CeldaCalendario.jsx
    │   │   └── EventoCalendario.jsx
    │   │
    │   ├── reportes/
    │   │   ├── FiltrosReportes.jsx
    │   │   ├── TablaReportes.jsx
    │   │   └── GraficoReportes.jsx
    │   │
    │   └── usuarios/
    │       ├── UsuarioForm.jsx
    │       └── UsuarioTable.jsx
    │
    ├── hooks/
    │   ├── useAuth.js
    │   ├── useClientes.js
    │   ├── useProfesionales.js
    │   ├── useCitas.js
    │   ├── useCalendario.js
    │   ├── usePagination.js
    │   ├── useDebounce.js
    │   └── useModal.js
    │
    ├── context/
    │   ├── AuthContext.jsx
    │   └── ToastContext.jsx
    │
    ├── pages/
    │   ├── auth/
    │   │   ├── LoginPage.jsx
    │   │   ├── ForgotPasswordPage.jsx
    │   │   └── ResetPasswordPage.jsx
    │   │
    │   ├── dashboard/
    │   │   └── DashboardPage.jsx
    │   │
    │   ├── clientes/
    │   │   ├── ClientesListPage.jsx
    │   │   ├── ClienteNewPage.jsx
    │   │   ├── ClienteEditPage.jsx
    │   │   └── ClienteDetailPage.jsx
    │   │
    │   ├── profesionales/
    │   │   ├── ProfesionalesListPage.jsx
    │   │   ├── ProfesionalNewPage.jsx
    │   │   ├── ProfesionalEditPage.jsx
    │   │   └── ProfesionalHorariosPage.jsx
    │   │
    │   ├── citas/
    │   │   ├── CitasListPage.jsx
    │   │   ├── CitaNewPage.jsx
    │   │   └── CitaEditPage.jsx
    │   │
    │   ├── calendario/
    │   │   └── CalendarioPage.jsx
    │   │
    │   ├── reportes/
    │   │   └── ReportesPage.jsx
    │   │
    │   ├── usuarios/
    │   │   ├── UsuariosListPage.jsx
    │   │   ├── UsuarioNewPage.jsx
    │   │   └── UsuarioEditPage.jsx
    │   │
    │   └── NotFoundPage.jsx
    │
    ├── routes/
    │   ├── AppRouter.jsx
    │   ├── PrivateRoute.jsx
    │   └── RoleRoute.jsx
    │
    ├── utils/
    │   ├── constants.js
    │   ├── formatDate.js
    │   ├── formatTime.js
    │   ├── validators.js
    │   └── roles.js
    │
    └── styles/
        └── globals.css
```

---

## 12. Estructura de Carpetas Backend

```
agendia-backend/
│
├── package.json
├── .env
├── .env.example
├── .eslintrc.cjs
├── .prettierrc
├── nodemon.json
│
└── src/
    ├── server.js                 # Punto de entrada
    ├── app.js                    # Configuración de Express
    │
    ├── config/
    │   ├── database.js           # Conexión Sequelize a MySQL
    │   ├── auth.js               # Configuración JWT (secret, expires)
    │   └── cors.js               # Configuración CORS
    │
    ├── middlewares/
    │   ├── auth.middleware.js     # Verificar JWT
    │   ├── role.middleware.js     # Verificar rol
    │   ├── validate.middleware.js # Validar body con Joi/Zod
    │   ├── errorHandler.middleware.js
    │   └── notFound.middleware.js
    │
    ├── routes/
    │   ├── index.js              # Agrupador de rutas
    │   ├── auth.routes.js
    │   ├── usuario.routes.js
    │   ├── profesional.routes.js
    │   ├── cliente.routes.js
    │   ├── cita.routes.js
    │   ├── horario.routes.js
    │   ├── especialidad.routes.js
    │   ├── reporte.routes.js
    │   └── dashboard.routes.js
    │
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── usuario.controller.js
    │   ├── profesional.controller.js
    │   ├── cliente.controller.js
    │   ├── cita.controller.js
    │   ├── horario.controller.js
    │   ├── especialidad.controller.js
    │   ├── reporte.controller.js
    │   └── dashboard.controller.js
    │
    ├── services/
    │   ├── auth.service.js
    │   ├── usuario.service.js
    │   ├── profesional.service.js
    │   ├── cliente.service.js
    │   ├── cita.service.js
    │   ├── horario.service.js
    │   ├── especialidad.service.js
    │   ├── reporte.service.js
    │   └── dashboard.service.js
    │
    ├── models/
    │   ├── index.js              # Inicialización de modelos (Sequelize)
    │   ├── Usuario.js
    │   ├── Profesional.js
    │   ├── Cliente.js
    │   ├── Cita.js
    │   ├── Especialidad.js
    │   ├── ProfesionalEspecialidad.js
    │   └── HorarioProfesional.js
    │
    ├── validators/
    │   ├── auth.validator.js
    │   ├── usuario.validator.js
    │   ├── cliente.validator.js
    │   ├── profesional.validator.js
    │   ├── cita.validator.js
    │   └── horario.validator.js
    │
    ├── utils/
    │   ├── jwt.js                 # Helper para generar/verificar JWT
    │   ├── bcrypt.js              # Helper para hash/comparar
    │   ├── apiResponse.js         # Estandarizar respuestas API
    │   ├── apiError.js            # Clase personalizada de error
    │   ├── constants.js           # Constantes del sistema
    │   └── helpers.js             # Utilidades varias
    │
    ├── templates/
    │   └── emails/
    │       ├── resetPassword.html
    │       └── confirmacionCita.html
    │
    └── database/
        ├── migrations/           # Migraciones (si se usa Sequelize CLI)
        │   └── ...
        └── seeders/              # Datos semilla
            └── 001-admin-seeder.js
```

---

## 13. API REST Completa

### Base URL

```
Desarrollo: http://localhost:3000/api
Producción: https://api.agendia.com/api
```

### Formato de Respuesta Estándar

```json
// Éxito
{
  "ok": true,
  "data": { ... },
  "message": "Recurso obtenido exitosamente",
  "pagination": { "total": 100, "page": 1, "limit": 10, "pages": 10 }
}

// Error
{
  "ok": false,
  "message": "Error descriptivo",
  "errors": [ ... ]  // Solo en validaciones
}
```

### Módulo de Autenticación

| Método | Endpoint | Descripción | Auth | Rol |
|---|---|---|---|---|
| POST | `/auth/login` | Iniciar sesión | No | - |
| POST | `/auth/logout` | Cerrar sesión | Sí | * |
| POST | `/auth/forgot-password` | Solicitar recuperación | No | - |
| POST | `/auth/reset-password/:token` | Restablecer contraseña | No | - |
| GET | `/auth/me` | Obtener perfil actual | Sí | * |
| PATCH | `/auth/change-password` | Cambiar contraseña | Sí | * |

**POST /auth/login**
```json
// Request
{
  "email": "admin@agendia.com",
  "password": "Admin123!"
}

// Response 200
{
  "ok": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "usuario": {
      "id": 1,
      "nombre": "Administrador",
      "email": "admin@agendia.com",
      "rol": "admin"
    }
  },
  "message": "Inicio de sesión exitoso"
}
```

### Módulo de Usuarios

| Método | Endpoint | Descripción | Auth | Rol |
|---|---|---|---|---|
| GET | `/usuarios` | Listar todos los usuarios | Sí | admin |
| GET | `/usuarios/:id` | Obtener un usuario | Sí | admin |
| POST | `/usuarios` | Crear usuario | Sí | admin |
| PUT | `/usuarios/:id` | Actualizar usuario | Sí | admin |
| PATCH | `/usuarios/:id/activar` | Activar/desactivar | Sí | admin |
| DELETE | `/usuarios/:id` | Eliminar usuario | Sí | admin |

**POST /usuarios**
```json
// Request
{
  "nombre": "Dr. Juan Pérez",
  "email": "juan@email.com",
  "password": "Pass123!",
  "rol": "profesional"
}

// Response 201
{
  "ok": true,
  "data": {
    "id": 2,
    "nombre": "Dr. Juan Pérez",
    "email": "juan@email.com",
    "rol": "profesional",
    "activo": true
  },
  "message": "Usuario creado exitosamente"
}
```

### Módulo de Profesionales

| Método | Endpoint | Descripción | Auth | Rol |
|---|---|---|---|---|
| GET | `/profesionales` | Listar profesionales | Sí | * |
| GET | `/profesionales/:id` | Obtener profesional | Sí | * |
| POST | `/profesionales` | Crear profesional | Sí | admin |
| PUT | `/profesionales/:id` | Actualizar profesional | Sí | admin |
| DELETE | `/profesionales/:id` | Eliminar profesional | Sí | admin |
| GET | `/profesionales/:id/horarios` | Obtener horarios | Sí | * |
| PUT | `/profesionales/:id/horarios` | Actualizar horarios | Sí | admin, profesional |
| GET | `/profesionales/:id/disponibilidad` | Disponibilidad por fecha | Sí | * |

**Query params para GET /profesionales:**
- `?activo=true` — solo activos
- `?especialidad=1` — filtrar por especialidad

**GET /profesionales/:id/disponibilidad?fecha=2026-06-15**
```json
// Response
{
  "ok": true,
  "data": {
    "profesional_id": 1,
    "fecha": "2026-06-15",
    "dia_semana": 2,
    "horarios_disponibles": [
      "09:00", "09:30", "10:00", "10:30",
      "11:00", "11:30", "14:00", "14:30",
      "15:00", "15:30", "16:00", "16:30"
    ]
  }
}
```

### Módulo de Clientes

| Método | Endpoint | Descripción | Auth | Rol |
|---|---|---|---|---|
| GET | `/clientes` | Listar clientes | Sí | * |
| GET | `/clientes/:id` | Obtener cliente | Sí | * |
| POST | `/clientes` | Crear cliente | Sí | admin, recepcionista |
| PUT | `/clientes/:id` | Actualizar cliente | Sí | admin, recepcionista |
| DELETE | `/clientes/:id` | Eliminar cliente | Sí | admin |
| GET | `/clientes/:id/historial` | Historial de citas | Sí | * |

**Query params para GET /clientes:**
- `?q=termino` — búsqueda por nombre, email o teléfono
- `?page=1&limit=20` — paginación

**GET /clientes?q=juan**
```json
// Response
{
  "ok": true,
  "data": [
    {
      "id": 1,
      "nombre": "Juan López",
      "email": "juan@email.com",
      "telefono": "555-0101",
      "total_citas": 5,
      "ultima_cita": "2026-06-10T15:00:00"
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 20,
    "pages": 1
  }
}
```

### Módulo de Especialidades

| Método | Endpoint | Descripción | Auth | Rol |
|---|---|---|---|---|
| GET | `/especialidades` | Listar especialidades | Sí | * |
| POST | `/especialidades` | Crear especialidad | Sí | admin |
| PUT | `/especialidades/:id` | Actualizar | Sí | admin |
| DELETE | `/especialidades/:id` | Eliminar | Sí | admin |

### Módulo de Citas

| Método | Endpoint | Descripción | Auth | Rol |
|---|---|---|---|---|
| GET | `/citas` | Listar citas (con filtros) | Sí | * |
| GET | `/citas/:id` | Obtener cita | Sí | * |
| POST | `/citas` | Crear cita | Sí | admin, recepcionista |
| PUT | `/citas/:id` | Actualizar cita | Sí | admin, recepcionista |
| PATCH | `/citas/:id/estado` | Cambiar estado | Sí | según regla |
| DELETE | `/citas/:id` | Eliminar cita | Sí | admin |

**Query params para GET /citas:**
- `?fecha=2026-06-15` — filtrar por fecha
- `?profesional_id=1` — filtrar por profesional
- `?cliente_id=1` — filtrar por cliente
- `?estado=pendiente` — filtrar por estado
- `?desde=2026-06-01&hasta=2026-06-30` — rango de fechas
- `?page=1&limit=20` — paginación

**POST /citas**
```json
// Request
{
  "cliente_id": 1,
  "profesional_id": 1,
  "fecha": "2026-06-15",
  "hora": "10:00",
  "notas": "Consulta general"
}

// Response 201
{
  "ok": true,
  "data": {
    "id": 10,
    "cliente": { "id": 1, "nombre": "Juan López" },
    "profesional": { "id": 1, "nombre": "Dr. Juan Pérez" },
    "fecha_hora_inicio": "2026-06-15T10:00:00",
    "fecha_hora_fin": "2026-06-15T10:30:00",
    "estado": "pendiente",
    "notas": "Consulta general"
  },
  "message": "Cita creada exitosamente"
}
```

**PATCH /citas/:id/estado**
```json
// Request
{
  "estado": "cancelada",
  "motivo_cancelacion": "El cliente canceló por enfermedad"
}

// Response 200
{
  "ok": true,
  "data": { "id": 10, "estado": "cancelada" },
  "message": "Estado actualizado exitosamente"
}
```

### Módulo de Dashboard

| Método | Endpoint | Descripción | Auth | Rol |
|---|---|---|---|---|
| GET | `/dashboard/resumen` | Resumen de actividad | Sí | admin, profesional |
| GET | `/dashboard/citas-hoy` | Citas del día | Sí | * |
| GET | `/dashboard/estadisticas-semanales` | Estadísticas semanales | Sí | admin |

**GET /dashboard/resumen**
```json
{
  "ok": true,
  "data": {
    "citas_hoy": 12,
    "citas_pendientes": 3,
    "clientes_nuevos_mes": 8,
    "profesionales_activos": 4,
    "ocupacion_promedio": 72.5
  }
}
```

### Módulo de Reportes

| Método | Endpoint | Descripción | Auth | Rol |
|---|---|---|---|---|
| GET | `/reportes/citas-por-fecha` | Citas agrupadas por fecha | Sí | admin |
| GET | `/reportes/citas-por-profesional` | Citas por profesional | Sí | admin |
| GET | `/reportes/clientes-atendidos` | Clientes atendidos | Sí | admin |

**Query params comunes:**
- `?desde=2026-01-01&hasta=2026-06-30` — rango obligatorio
- `?profesional_id=1` — filtro opcional

---

## 14. Roadmap de Desarrollo por Fases

### Fase 1: Fundación (Semanas 1-2)

**Objetivo:** Setup del proyecto, autenticación y gestión básica de usuarios.

| Tarea | Duración | Dependencias |
|---|---|---|
| Inicializar repositorio Git + GitHub | 0.5 día | - |
| Setup frontend (Vite + React + Tailwind + Router) | 1 día | - |
| Setup backend (Express + Sequelize + MySQL) | 1 día | - |
| Modelos de base de datos + migraciones | 1 día | Setup backend |
| Módulo de autenticación (login, registro, JWT) | 2 días | Modelos |
| Módulo de usuarios (CRUD para admin) | 2 días | Autenticación |
| Layout principal (Sidebar, Header) | 1 día | Frontend setup |
| Página de login funcional | 1 día | Layout + Auth |

**Hito 1:** Sistema con login funcional y gestión de usuarios.

### Fase 2: Core del Negocio (Semanas 3-4)

**Objetivo:** Módulos de clientes, profesionales, horarios y especialidades.

| Tarea | Duración | Dependencias |
|---|---|---|
| CRUD de especialidades | 1 día | Modelos |
| CRUD de profesionales | 2 días | Usuarios + Especialidades |
| CRUD de clientes | 2 días | Modelos |
| Búsqueda de clientes (autocompletado) | 1 día | Clientes |
| Gestión de horarios por profesional | 2 días | Profesionales |
| Lógica de validación de disponibilidad | 1.5 días | Horarios |

**Hito 2:** Base de datos poblada con clientes, profesionales y horarios.

### Fase 3: Citas y Calendario (Semanas 5-6)

**Objetivo:** Módulo principal de citas + calendario interactivo.

| Tarea | Duración | Dependencias |
|---|---|---|
| CRUD de citas (crear, editar, cancelar) | 3 días | Clientes + Profesionales |
| Validación de choque de horarios | 1 día | Citas |
| Cambio de estado (confirmar, realizada) | 1 día | Citas |
| Calendario vista mensual | 2 días | Citas |
| Calendario vista semanal | 1.5 días | Vista mensual |
| Calendario vista diaria | 1 día | Vistas previas |
| Dashboard con citas del día | 1 día | Citas |
| Dashboard con estadísticas básicas | 1 día | Citas |

**Hito 3:** Sistema funcional con creación y visualización de citas en calendario.

### Fase 4: Reportes y UX (Semanas 7-8)

**Objetivo:** Reportes, experiencia de usuario pulida y responsive final.

| Tarea | Duración | Dependencias |
|---|---|---|
| Módulo de reportes (backend) | 2 días | Citas |
| Interfaz de reportes con filtros | 2 días | Módulo reportes |
| Exportar reportes PDF/CSV | 1.5 días | Interfaz reportes |
| Recuperación de contraseña | 1 día | Auth |
| Responsive final (ajustes móviles) | 2 días | - |
| Pruebas de integración | 2 días | Todo lo anterior |
| Corrección de bugs | 2 días | Pruebas |

**Hito 4:** MVP completo desplegable.

### Fase 5: Pulido y Despliegue (Semana 9)

| Tarea | Duración | Dependencias |
|---|---|---|
| Pruebas de seguridad | 1 día | - |
| Documentación de API (Swagger/Postman) | 1 día | - |
| Configuración de producción (Nginx, SSL) | 1 día | - |
| Despliegue en servidor | 1 día | Configuración |
| Pruebas en producción | 1 día | Despliegue |

**Hito 5:** Sistema en producción.

---

## 15. Diseño UI/UX de Cada Pantalla

### Principios de Diseño

- **Paleta de colores:**
  - Primary: `#4F46E5` (Indigo)
  - Secondary: `#10B981` (Emerald)
  - Accent: `#F59E0B` (Amber)
  - Background: `#F9FAFB` (Gris muy claro)
  - Surface: `#FFFFFF`
  - Text: `#111827` (Casi negro)
  - Text secondary: `#6B7280`

- **Tipografía:** Inter (sans-serif), weights 400, 500, 600, 700.

- **Tamaño base:** 16px, escalado modular.

- **Espaciado:** Sistema de 4px (4, 8, 12, 16, 20, 24, 32, 40, 48...).

- **Sombras:** `shadow-sm` para cards, `shadow-lg` para modales.

- **Bordes:** `rounded-lg` (8px) en cards, `rounded-md` (6px) en inputs.

- **Transiciones:** 200ms ease en hover, 300ms en modales.

### Pantallas Detalladas

#### 1. Login (`/login`)

```
┌──────────────────────────────────────────────┐
│                                              │
│             ┌────────────────────┐            │
│             │   Logo Agendia     │            │
│             └────────────────────┘            │
│                                              │
│              Inicia sesión                    │
│           Ingresa tus credenciales           │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │  Correo electrónico                    │  │
│  │  user@email.com                        │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │  Contraseña                    👁️      │  │
│  │  ********                              │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  ¿Olvidaste tu contraseña?                  │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │         Iniciar sesión                 │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  ¿No tienes cuenta? Contacta al admin       │
│                                              │
└──────────────────────────────────────────────┘

Mobile: Vertical centrado, full width.
Desktop: Card centrado, max-w-md.
```

#### 2. Dashboard (`/dashboard`)

```
┌──────────────────────────────────────────────────────────────────┐
│  🔍 Buscar...                              👤 Admin   🔔 ⚙️ │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ¡Buenos días, Admin!                     📅 15 junio 2026      │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  Citas    │  │ Clientes │  │  Tasa    │  │ Profs.   │       │
│  │  de hoy   │  │  nuevos  │  │ ocupación │  │ activos  │       │
│  │  📋 12   │  │  👤 8    │  │  📊 72%  │  │  👨‍⚕️ 4   │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│                                                                  │
│  ┌─────────────────────────────────┐  ┌────────────────────────┐ │
│  │  Citas del día                  │  │  Gráfica semanal       │ │
│  │  ┌──────────────────────────┐   │  │   ██                   │ │
│  │  │ 09:00  Juan López     ✅ │   │   ██ ██                 │ │
│  │  │ 10:00  María García   ⏳ │   │   ██ ██ ██              │ │
│  │  │ 11:00  Carlos Ruiz    ❌ │   │   ██ ██ ██ ██           │ │
│  │  │ 11:30  Ana Torres     ✅ │   │   L M M J V S D         │ │
│  │  └──────────────────────────┘   │                           │ │
│  │  Ver todas →                    │                           │ │
│  └─────────────────────────────────┘  └────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

#### 3. Lista de Clientes (`/clientes`)

```
┌──────────────────────────────────────────────────────────────────┐
│  🔍 Buscar clientes...                    + Nuevo cliente       │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  Nombre         Email            Teléfono     Citas  Última ││
│  ├──────────────────────────────────────────────────────────────┤│
│  │  Juan López     juan@e.com      555-0101      5     10/06  ││
│  │  María García   maria@e.com     555-0102      3     08/06  ││
│  │  Carlos Ruiz    carlos@e.com    555-0103      8     12/06  ││
│  │  Ana Torres     ana@e.com       555-0104      2     05/06  ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  Mostrando 1-4 de 12          < 1 2 3 >                        │
└──────────────────────────────────────────────────────────────────┘
```

**Mobile:** Cada cliente se muestra como card (no tabla) con información apilada.

#### 4. Formulario Cliente (`/clientes/nuevo`)

```
┌──────────────────────────────────────────────────────────────────┐
│  ← Volver                    Nuevo Cliente                      │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  Nombre completo *                                           ││
│  │  ┌────────────────────────────────────────────────────────┐  ││
│  │  │                                                        │  ││
│  │  └────────────────────────────────────────────────────────┘  ││
│  │                                                              ││
│  │  Correo electrónico                                          ││
│  │  ┌────────────────────────────────────────────────────────┐  ││
│  │  │                                                        │  ││
│  │  └────────────────────────────────────────────────────────┘  ││
│  │                                                              ││
│  │  Teléfono *                                                  ││
│  │  ┌────────────────────────────────────────────────────────┐  ││
│  │  │                                                        │  ││
│  │  └────────────────────────────────────────────────────────┘  ││
│  │                                                              ││
│  │  Dirección                                                   ││
│  │  ┌────────────────────────────────────────────────────────┐  ││
│  │  │                                                        │  ││
│  │  └────────────────────────────────────────────────────────┘  ││
│  │                                                              ││
│  │  Notas                                                       ││
│  │  ┌────────────────────────────────────────────────────────┐  ││
│  │  │                                                        │  ││
│  │  └────────────────────────────────────────────────────────┘  ││
│  │                                                              ││
│  │  ┌──────────────┐  ┌──────────────┐                         ││
│  │  │   Cancelar   │  │   Guardar    │                         ││
│  │  └──────────────┘  └──────────────┘                         ││
│  └──────────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────┘
```

#### 5. Calendario (`/calendario`)

```
┌──────────────────────────────────────────────────────────────────┐
│  ◀  Hoy  ▶              Junio 2026           📅 | 📅 | 📅      │
│                                                   Día Sem Mes    │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────┬─────┬─────┬─────┬─────┬─────┬─────┐                  │
│  │ Lun │ Mar │ Mié │ Jue │ Vie │ Sáb │ Dom │                  │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤                  │
│  │     │  1  │  2  │  3  │  4  │  5  │  6  │                  │
│  │     │     │ 📋2 │     │     │     │     │                  │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤                  │
│  │  7  │  8  │  9  │  10 │  11 │  12 │  13 │                  │
│  │     │ 📋1 │     │ 📋3 │     │     │     │                  │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤                  │
│  │  14 │  15 │  16 │  17 │  18 │  19 │  20 │                  │
│  │     │ 📋4 │     │     │     │     │     │                  │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤                  │
│  │  21 │  22 │  23 │  24 │  25 │  26 │  27 │                  │
│  │     │     │     │     │     │     │     │                  │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤                  │
│  │  28 │  29 │  30 │     │     │     │     │                  │
│  │     │     │     │     │     │     │     │                  │
│  └─────┴─────┴─────┴─────┴─────┴─────┴─────┘                  │
│                                                                  │
│  📋 = Días con citas (número = cantidad)                       │
└──────────────────────────────────────────────────────────────────┘
```

#### 6. Vista Diaria (`/calendario/dia?fecha=2026-06-15`)

```
┌──────────────────────────────────────────────────────────────────┐
│  ◀  Hoy  ▶           15 de junio 2026          Día │ Sem │ Mes │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  09:00  ┌────────────────────────────────────────────────┐     │
│         │  Juan López  ·  Consulta general               │     │
│         │  ✅ Confirmada  ·  Dr. Pérez                   │     │
│         │  [Ver detalle] [Cancelar]                      │     │
│         └────────────────────────────────────────────────┘     │
│                                                                  │
│  09:30  ┌────────────────────────────────────────────────┐     │
│         │  (Disponible)                                  │     │
│         └────────────────────────────────────────────────┘     │
│                                                                  │
│  10:00  ┌────────────────────────────────────────────────┐     │
│         │  María García  ·  Limpieza dental              │     │
│         │  ⏳ Pendiente  ·  Dr. Pérez                    │     │
│         │  [Confirmar] [Reprogramar] [Cancelar]          │     │
│         └────────────────────────────────────────────────┘     │
│                                                                  │
│  ...                                                           │
│                                                                  │
│  18:00  ┌────────────────────────────────────────────────┐     │
│         │  (Disponible)                                  │     │
│         └────────────────────────────────────────────────┘     │
└──────────────────────────────────────────────────────────────────┘
```

#### 7. Perfil del Profesional (`/profesionales/1/horarios`)

```
┌──────────────────────────────────────────────────────────────────┐
│  ← Volver                    Dr. Juan Pérez                     │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────┐  ┌──────────────────────────────────┐ │
│  │  Avatar              │  │  Nombre: Dr. Juan Pérez          │ │
│  │  [Foto]              │  │  Email: juan@email.com           │ │
│  │                      │  │  Rol: Profesional                │ │
│  │                      │  │  Tel: 555-1000                   │ │
│  │                      │  │  Especialidades: 🩺 General      │ │
│  └──────────────────────┘  └──────────────────────────────────┘ │
│                                                                  │
│  Horarios Disponibles                                           │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  Día          Inicio   Fin     Activo                        ││
│  │  Lunes        09:00    13:00   ● ● ● ○                      ││
│  │  Lunes        14:00    18:00   ● ● ● ○                      ││
│  │  Martes       09:00    17:00   ● ● ● ○                      ││
│  │  Miércoles    09:00    13:00   ● ● ● ○                      ││
│  │  Jueves       09:00    17:00   ● ● ● ○                      ││
│  │  Viernes      09:00    15:00   ● ● ● ○                      ││
│  │  Sábado       --       --      ○ ○ ○ ○                      ││
│  │  Domingo      --       --      ○ ○ ○ ○                      ││
│  │                          [Editar horarios]                  ││
│  └──────────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────┘
```

#### 8. Reportes (`/reportes`)

```
┌──────────────────────────────────────────────────────────────────┐
│  Reportes                          Exportar 📄 PDF  📊 CSV      │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Filtros:                                                        │
│  ┌──────────┐  ┌──────────┐  ┌────────────────┐  ┌──────────┐ │
│  │ Desde    │  │ Hasta    │  │ Profesional    │  │ Aplicar  │ │
│  │ 01/06/26 │  │ 15/06/26 │  │ Todos          │  │          │ │
│  └──────────┘  └──────────┘  └────────────────┘  └──────────┘ │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  Gráfico de barras: Citas por fecha                         ││
│  │   ██                                                         ││
│  │   ██ ██                                                      ││
│  │   ██ ██ ██                                                   ││
│  │   ██ ██ ██ ██ ██                                             ││
│  │   01  02  03  04  05  06  07  08  09  10  11  12  13  14  15││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌──────────────┬──────────────┬──────────┬────────────────────┐ │
│  │  Profesional │  Citas       │  Clientes│  Tasa ocupación   │ │
│  ├──────────────┼──────────────┼──────────┼────────────────────┤ │
│  │  Dr. Pérez   │  45          │  30      │  78%               │ │
│  │  Dra. López  │  38          │  25      │  65%               │ │
│  │  Dr. Ruiz    │  52          │  35      │  90%               │ │
│  └──────────────┴──────────────┴──────────┴────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

---

## 16. Wireframes Descriptivos

### Wireframe 1: Flujo de Login

```
[Pantalla Login]
        │
        ▼
  ¿Credenciales válidas? ──NO──> [Mensaje error: "Credenciales incorrectas"]
        │
       SÍ
        │
        ▼
  Verificar rol
        │
        ├── admin ──────────> [Dashboard Admin]
        │
        ├── profesional ────> [Dashboard Profesional (solo sus citas)]
        │
        └── recepcionista ──> [Dashboard Recepcionista (resumen)]
```

### Wireframe 2: Flujo de Creación de Cita

```
[Botón "Nueva Cita" en navbar o calendario]
        │
        ▼
┌──────────────────────────────────────────┐
│  Modal: Nueva Cita                       │
│                                          │
│  Cliente: [Buscar... ▼]                  │
│  Profesional: [Seleccionar... ▼]         │
│  Fecha: [📅 15/06/2026]                  │
│                                          │
│  ─── Horarios disponibles ───            │
│  [09:00] [09:30] [10:00] ✕             │
│  [10:30] [11:00] ✕                     │
│  [14:00] [14:30] [15:00]               │
│                                          │
│  Notas: [______________________________] │
│                                          │
│  [Cancelar]        [Agendar cita]       │
└──────────────────────────────────────────┘
        │
        ▼
  Validar disponibilidad
        │
        ├── Disponible ──> [Cita creada] → [Toast éxito] → [Cerrar modal]
        │
        └── Ocupado ──> [Toast error + sugerir horario alternativo]
```

### Wireframe 3: Navegación General (Mobile)

```
┌─────────────────────────────────────────────┐
│  ☰  Agendia                     👤 Admin   │
├─────────────────────────────────────────────┤
│                                             │
│  (Contenido de la página actual)            │
│                                             │
│                                             │
│                                             │
│                                             │
│                                             │
│                                             │
├─────────────────────────────────────────────┤
│  Menú inferior (Mobile)                     │
│  [🏠] [📋] [👤] [📅] [📊]                 │
│  Inicio Citas Clientes Calend. Reportes    │
└─────────────────────────────────────────────┘

Desktop: Sidebar lateral fijo, menú superior horizontal.
Mobile: Bottom navigation con 5 íconos, menú hamburguesa para opciones secundarias.
```

### Wireframe 4: Estructura de Componentes (Dashboard)

```
MainLayout
├── Sidebar (izquierda, fijo en desktop)
│   ├── Logo
│   ├── NavItem: Dashboard
│   ├── NavItem: Clientes
│   ├── NavItem: Profesionales
│   ├── NavItem: Calendario
│   ├── NavItem: Citas
│   ├── Divider
│   ├── NavItem: Reportes (solo admin)
│   ├── NavItem: Usuarios (solo admin)
│   └── NavItem: Cerrar sesión
│
├── Header (superior)
│   ├── Título de página actual
│   ├── SearchInput (global)
│   ├── Notificaciones (badge)
│   └── UserMenu (avatar + nombre + dropdown)
│
└── Content (área principal)
    ├── (Renderizado dinámico según ruta)
    │
    ├── DashboardPage
    │   ├── StatsRow
    │   │   ├── StatsCard (citas hoy)
    │   │   ├── StatsCard (clientes nuevos)
    │   │   ├── StatsCard (ocupación)
    │   │   └── StatsCard (prof. activos)
    │   ├── CitasDelDia (lista)
    │   └── GraficoSemanal (chart)
    │
    ├── ClientesListPage
    │   ├── SearchInput
    │   ├── Button "Nuevo cliente"
    │   ├── ClienteTable (o cards en mobile)
    │   └── Pagination
    │
    ├── CitaNewPage / ReprogramarModal
    │   └── CitaForm
    │       ├── SelectCliente (autocomplete)
    │       ├── SelectProfesional
    │       ├── DatePicker
    │       ├── HoraSelector (grid)
    │       └── TextArea (notas)
    │
    └── CalendarioPage
        ├── Toolbar (mes + navegación + vista)
        └── CalendarioView
            ├── VistaMensual (grilla 7x6)
            ├── VistaSemanal (7 columnas)
            └── VistaDiaria (timeline vertical)
```

---

## 17. Plan de Despliegue

### Estrategia de Despliegue

Se utilizará un VPS (Ubuntu 22.04 LTS) con Nginx como reverse proxy.

### Requisitos de Infraestructura

| Recurso | Especificación |
|---|---|
| Servidor | VPS 2 vCPU, 4GB RAM, 50GB SSD |
| SO | Ubuntu 22.04 LTS |
| Node.js | v20 LTS |
| MySQL | 8.0+ |
| Nginx | Última estable |
| PM2 | Gestor de procesos Node.js |
| Certbot | SSL/TLS Let's Encrypt |
| Git | Última versión |

### Diagrama de Despliegue

```
                         ┌─────────────┐
                         │   Usuario   │
                         │  (Browser)  │
                         └──────┬──────┘
                                │ HTTPS :443
                                ▼
                      ┌─────────────────┐
                      │     Nginx       │
                      │  (SSL/TLS)     │
                      │  (Static files)│
                      └────────┬────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
     ┌────────────────┐ ┌────────────────┐ ┌──────────────┐
     │ /api/*         │ │ /*             │ │  (Opcional)  │
     │ Proxy Pass     │ │ Static Files   │ │  Redis Cache │
     │ localhost:3000 │ │ /dist          │ └──────────────┘
     └────────┬───────┘ └────────────────┘
              │
              ▼
     ┌────────────────┐
     │  Node.js App   │
     │  (PM2)         │
     │  localhost:3000│
     └────────┬───────┘
              │
              ▼
     ┌────────────────┐
     │    MySQL 8.0   │
     │  localhost:3306│
     └────────────────┘
```

### Pasos de Despliegue

#### 1. Preparación del Servidor

```bash
# Actualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar dependencias
sudo apt install -y nginx git curl

# Instalar Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Instalar PM2 globalmente
npm install -g pm2

# Instalar MySQL 8.0
sudo apt install -y mysql-server
sudo mysql_secure_installation
```

#### 2. Configuración de Base de Datos

```bash
# Crear base de datos y usuario
sudo mysql -u root -p
```

```sql
CREATE DATABASE agendia_prod CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'agendia_user'@'localhost' IDENTIFIED BY 'password_seguro';
GRANT ALL PRIVILEGES ON agendia_prod.* TO 'agendia_user'@'localhost';
FLUSH PRIVILEGES;
```

#### 3. Clonar y Configurar Proyecto

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/agendia.git
cd agendia

# Backend
cd agendia-backend
npm install
cp .env.example .env
# Editar .env con credenciales de producción

# Frontend
cd ../agendia-frontend
npm install
cp .env.example .env
# Editar .env con URL de API de producción
npm run build
```

#### 4. Configurar Nginx

```nginx
# /etc/nginx/sites-available/agendia

server {
    listen 80;
    server_name agendia.com www.agendia.com;

    # Redirigir a HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name agendia.com www.agendia.com;

    ssl_certificate /etc/letsencrypt/live/agendia.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/agendia.com/privkey.pem;

    # Seguridad
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options DENY;
    add_header X-XSS-Protection "1; mode=block";

    # Archivos estáticos del frontend
    root /var/www/agendia/agendia-frontend/dist;
    index index.html;

    # API reverse proxy
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # SPA fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache de archivos estáticos
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

#### 5. SSL con Certbot

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d agendia.com -d www.agendia.com
```

#### 6. Iniciar Aplicación con PM2

```bash
cd /var/www/agendia/agendia-backend
pm2 start src/server.js --name agendia-api
pm2 save
pm2 startup
```

#### 7. Pipeline CI/CD (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install dependencies & build frontend
        run: |
          cd agendia-frontend
          npm ci
          npm run build

      - name: Install backend dependencies
        run: |
          cd agendia-backend
          npm ci --production

      - name: Deploy to server via SSH
        uses: appleboy/scp-action@v0.1.7
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          source: "agendia-frontend/dist,agendia-backend/*"
          target: "/var/www/agendia"
          strip_components: 0

      - name: Restart PM2
        uses: appleboy/ssh-action@v1.0.3
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd /var/www/agendia/agendia-backend
            pm2 restart agendia-api
```

---

## 18. Buenas Prácticas de Seguridad

### 1. Autenticación y Sesiones

- **bcrypt:** Usar `bcrypt` con salt rounds ≥ 10 para todas las contraseñas.
- **JWT:** Tokens firmados con RS256 o HS256, expiración 8h (access) + 7d (refresh).
- **Refresh token:** Almacenado en `httpOnly` cookie, no accesible desde JS.
- **Rate limiting:** Limitar intentos de login (max 5 en 15 min) usando `express-rate-limit`.

```javascript
// Ejemplo de rate limiting
const rateLimit = require('express-rate-limit');
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5,
  message: { ok: false, message: 'Demasiados intentos. Intenta en 15 minutos.' }
});
app.post('/api/auth/login', loginLimiter, authController.login);
```

### 2. Protección de API

- **Helmet:** Middleware que establece headers de seguridad HTTP.
- **CORS:** Restringir orígenes permitidos en producción.
- **Validación de entrada:** Validar y sanitizar todos los inputs con Joi o Zod.
- **SQL Injection:** Usar ORM (Sequelize) con queries parametrizadas; nunca concatenar SQL.

```javascript
// CORS estricto en producción
const cors = require('cors');
app.use(cors({
  origin: process.env.FRONTEND_URL, // https://agendia.com
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));
```

### 3. Headers de Seguridad (Helmet)

```javascript
const helmet = require('helmet');
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:"],
      connectSrc: ["'self'", process.env.FRONTEND_URL]
    }
  }
}));
```

### 4. Manejo de Errores Seguro

- Nunca exponer stack traces en producción.
- Mensajes de error genéricos al cliente ("Error interno del servidor").
- Loggear errores completos en servidor (Winston o Morgan).

```javascript
// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack); // Log interno

  res.status(err.status || 500).json({
    ok: false,
    message: process.env.NODE_ENV === 'production'
      ? 'Error interno del servidor'
      : err.message
  });
});
```

### 5. Almacenamiento Seguro de Datos

- **Contraseñas:** Solo almacenar hash bcrypt, nunca texto plano.
- **Tokens JWT:** No almacenar en localStorage; usar `httpOnly` cookies para refresh tokens.
- **Variables de entorno:** Todas las credenciales en `.env`, no committear al repo.
- **Backups:** Cifrar backups de base de datos.

### 6. Prevención de Ataques Comunes

| Ataque | Mitigación |
|---|---|
| XSS | React sanitiza por defecto; CSP headers |
| CSRF | SameSite cookies; tokens CSRF si es necesario |
| SQL Injection | ORM con queries parametrizadas |
| Brute Force | Rate limiting + cuenta bloqueada tras N intentos |
| Man-in-the-Middle | HTTPS obligatorio (HSTS) |
| Path Traversal | Validación de rutas, no usar input del usuario en rutas de archivos |

### 7. Autorización por Roles

```javascript
// Middleware de roles (backend)
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.usuario.rol)) {
      return res.status(403).json({
        ok: false,
        message: 'No tienes permiso para realizar esta acción'
      });
    }
    next();
  };
};

// Uso
router.delete('/usuarios/:id',
  authMiddleware,
  authorize('admin'),
  usuarioController.eliminar
);
```

### 8. Frontend Seguro

- **No almacenar tokens sensibles en localStorage.**
- **Sanitizar inputs del usuario** antes de mostrar (React lo hace por defecto con JSX).
- **Validación tanto en frontend como en backend** (nunca confiar solo en frontend).
- **Ocultar elementos UI según rol** pero siempre validar en backend.

```jsx
// Frontend: ruta protegida por rol
<Route
  path="/usuarios"
  element={
    <RoleRoute allowedRoles={['admin']}>
      <UsuariosListPage />
    </RoleRoute>
  }
/>
```

### 9. Checklist de Seguridad Pre-Despliegue

- [ ] HTTPS configurado y redirigiendo desde HTTP.
- [ ] Headers de seguridad (Helmet) activos.
- [ ] CORS configurado solo para el dominio del frontend.
- [ ] Variables de entorno configuradas (no defaults inseguros).
- [ ] Contraseña por defecto del admin cambiada.
- [ ] Rate limiting activo en `/auth/login`.
- [ ] Logging de errores configurado (sin exponer detalles).
- [ ] Base de datos no accesible públicamente.
- [ ] Node.js y dependencias actualizadas (`npm audit`).
- [ ] Backups automáticos configurados.

---

## Apéndice: Stack Tecnológico Detallado

### Frontend

| Tecnología | Versión | Propósito |
|---|---|---|
| React | ^18.3 | Librería UI |
| Vite | ^5 | Bundler y dev server |
| Tailwind CSS | ^3.4 | Framework CSS utility-first |
| React Router | ^6.23 | Enrutamiento SPA |
| Axios | ^1.7 | Cliente HTTP |
| date-fns | ^3.6 | Manipulación de fechas |
| react-hot-toast | ^2.4 | Notificaciones toast |
| recharts | ^2.12 | Gráficas y charts |
| react-big-calendar | ^1.14 | Calendario interactivo |
| @heroicons/react | ^2.1 | Iconos SVG |
| react-hook-form | ^7.51 | Manejo de formularios |
| zod | ^3.23 | Validación de esquemas |
| clsx | ^2.1 | Condicional de clases |

### Backend

| Tecnología | Versión | Propósito |
|---|---|---|
| Node.js | ^20 LTS | Runtime |
| Express | ^4.19 | Framework HTTP |
| Sequelize | ^6.37 | ORM para MySQL |
| mysql2 | ^3.9 | Driver MySQL |
| jsonwebtoken | ^9.0 | JWT |
| bcryptjs | ^2.4 | Hashing de contraseñas |
| joi | ^17.13 | Validación de schemas |
| helmet | ^7.1 | Seguridad HTTP |
| cors | ^2.8 | CORS |
| morgan | ^1.10 | Logging HTTP |
| express-rate-limit | ^7.2 | Rate limiting |
| winston | ^3.13 | Logging estructurado |
| dotenv | ^16.4 | Variables de entorno |
| nodemailer | ^6.9 | Envío de emails |

---

*Documento generado como parte del plan de arquitectura del proyecto Agendia v1.0.0.*
