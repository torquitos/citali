CREATE DATABASE IF NOT EXISTS agendia
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE agendia;

-- Tabla: usuarios (autenticación y roles)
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

-- Tabla: profesionales (extiende a usuarios)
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

-- Tabla: clientes (personas atendidas, no inician sesión)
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

-- Tabla: especialidades (catálogo de servicios)
CREATE TABLE especialidades (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL UNIQUE,
  descripcion TEXT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla pivote: profesionales <-> especialidades (N:M)
CREATE TABLE profesionales_especialidades (
  profesional_id  INT UNSIGNED NOT NULL,
  especialidad_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (profesional_id, especialidad_id),
  FOREIGN KEY (profesional_id) REFERENCES profesionales(id) ON DELETE CASCADE,
  FOREIGN KEY (especialidad_id) REFERENCES especialidades(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabla: horarios semanales de cada profesional
CREATE TABLE horarios_profesionales (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  profesional_id  INT UNSIGNED NOT NULL,
  dia_semana      TINYINT(1) NOT NULL COMMENT '1=Lun,2=Mar,3=Mie,4=Jue,5=Vie,6=Sab,7=Dom',
  hora_inicio     TIME NOT NULL,
  hora_fin        TIME NOT NULL,
  activo          TINYINT(1) DEFAULT 1,
  FOREIGN KEY (profesional_id) REFERENCES profesionales(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabla: citas (corazón del sistema)
CREATE TABLE citas (
  id                  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cliente_id          INT UNSIGNED NOT NULL,
  profesional_id      INT UNSIGNED NOT NULL,
  usuario_id          INT UNSIGNED NOT NULL COMMENT 'usuario que registró la cita',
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

-- Índices optimizados para consultas frecuentes

-- Login: cubierto por UNIQUE en email (índice implícito)

-- Búsqueda de clientes
CREATE INDEX idx_clientes_nombre ON clientes(nombre);
CREATE INDEX idx_clientes_telefono ON clientes(telefono);
CREATE FULLTEXT INDEX ft_clientes_busqueda ON clientes(nombre, email, telefono);

-- Calendario del profesional (su agenda diaria/semanal/mensual)
CREATE INDEX idx_citas_prof_fecha ON citas(profesional_id, fecha_hora_inicio);

-- Reportes por fecha (admin)
CREATE INDEX idx_citas_fecha ON citas(fecha_hora_inicio);

-- Historial del cliente
CREATE INDEX idx_citas_cliente_fecha ON citas(cliente_id, fecha_hora_inicio DESC);

-- Dashboard: citas del día por estado
CREATE INDEX idx_citas_fecha_estado ON citas(fecha_hora_inicio, estado);

-- Filtros por estado
CREATE INDEX idx_citas_estado ON citas(estado);

-- Trazabilidad (quién creó la cita)
CREATE INDEX idx_citas_usuario ON citas(usuario_id);

-- Horarios activos por profesional
CREATE INDEX idx_horarios_prof_activo ON horarios_profesionales(profesional_id, activo);
