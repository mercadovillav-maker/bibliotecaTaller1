-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 11-12-2026 a las 12:26:40
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `script_biblioteca_mysql`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `areas`
--

CREATE TABLE `areas` (
  `coda` int(11) NOT NULL,
  `nombre` varchar(40) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1,
  `observacion` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `areas`
--

INSERT INTO `areas` (`coda`, `nombre`, `estado`, `observacion`) VALUES
(1, 'matematicas', 1, 'sin observacion'),
(2, 'Matemáticas', 1, NULL),
(3, 'Programación', 1, NULL),
(4, 'Física', 1, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `autores`
--

CREATE TABLE `autores` (
  `coda` int(11) NOT NULL,
  `nombre` varchar(60) NOT NULL,
  `ap` varchar(40) DEFAULT NULL,
  `am` varchar(40) DEFAULT NULL,
  `genero` varchar(1) DEFAULT NULL,
  `estado` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `datos`
--

CREATE TABLE `datos` (
  `ci` int(11) NOT NULL,
  `codper` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `datos`
--

INSERT INTO `datos` (`ci`, `codper`) VALUES
(1234567, 1),
(7654321, 2),
(10661266, 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ddevol`
--

CREATE TABLE `ddevol` (
  `codd` int(11) NOT NULL,
  `codinv` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ddevol`
--

INSERT INTO `ddevol` (`codd`, `codinv`) VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `dprestamo`
--

CREATE TABLE `dprestamo` (
  `codp` int(11) NOT NULL,
  `codinv` int(11) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `dprestamo`
--

INSERT INTO `dprestamo` (`codp`, `codinv`, `estado`) VALUES
(1, 1, 0),
(2, 2, 0),
(3, 3, 0),
(4, 4, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `editoriales`
--

CREATE TABLE `editoriales` (
  `code` int(11) NOT NULL,
  `nombre` varchar(40) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `editoriales`
--

INSERT INTO `editoriales` (`code`, `nombre`, `estado`) VALUES
(1, 'Editorial Demo', 1),
(2, 'Editorial Pearson', 1),
(3, 'Editorial McGraw-Hill', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ejemplares`
--

CREATE TABLE `ejemplares` (
  `codinv` int(11) NOT NULL,
  `disponible` int(11) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1,
  `codt` int(11) NOT NULL,
  `per_resp` varchar(15) NOT NULL,
  `per_anula` varchar(15) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ejemplares`
--

INSERT INTO `ejemplares` (`codinv`, `disponible`, `estado`, `codt`, `per_resp`, `per_anula`) VALUES
(1, 1, 1, 1, 'admin', NULL),
(2, 1, 1, 1, 'admin', NULL),
(3, 1, 1, 2, 'admin', NULL),
(4, 0, 1, 2, 'admin', NULL),
(5, 1, 1, 2, 'admin', NULL),
(6, 1, 1, 3, 'admin', NULL),
(7, 1, 1, 3, 'admin', NULL),
(8, 1, 1, 3, 'admin', NULL),
(9, 1, 1, 4, 'admin', NULL),
(10, 1, 1, 4, 'admin', NULL),
(11, 1, 1, 4, 'admin', NULL),
(12, 1, 1, 5, 'admin', NULL),
(13, 1, 1, 5, 'admin', NULL),
(14, 1, 1, 5, 'admin', NULL),
(15, 1, 1, 6, 'admin', NULL),
(16, 1, 1, 6, 'admin', NULL),
(17, 1, 1, 6, 'admin', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `escriben`
--

CREATE TABLE `escriben` (
  `coda` int(11) NOT NULL,
  `codt` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mdevol`
--

CREATE TABLE `mdevol` (
  `codd` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1,
  `login` varchar(15) NOT NULL,
  `codp` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `mdevol`
--

INSERT INTO `mdevol` (`codd`, `fecha`, `estado`, `login`, `codp`) VALUES
(1, '2026-12-10', 1, 'linda', 1),
(2, '2026-12-10', 1, 'linda', 2),
(3, '2026-12-10', 1, 'linda', 3),
(4, '2026-12-10', 0, 'linda', 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `menus`
--

CREATE TABLE `menus` (
  `codm` int(11) NOT NULL,
  `nombre` varchar(40) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `menus`
--

INSERT INTO `menus` (`codm`, `nombre`, `estado`) VALUES
(1, 'Administración', 1),
(2, 'Catálogo', 1),
(3, 'Préstamos y Devoluciones', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mepro`
--

CREATE TABLE `mepro` (
  `codm` int(11) NOT NULL,
  `codp` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `mepro`
--

INSERT INTO `mepro` (`codm`, `codp`) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(1, 5),
(1, 6),
(1, 7),
(2, 8),
(2, 9),
(2, 10),
(2, 11),
(2, 12),
(2, 13),
(2, 14),
(3, 15),
(3, 16),
(3, 17);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mprestamo`
--

CREATE TABLE `mprestamo` (
  `codp` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `fini` date NOT NULL,
  `ffin` date NOT NULL,
  `tipopres` int(11) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1,
  `ci` int(11) NOT NULL,
  `login` varchar(15) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `mprestamo`
--

INSERT INTO `mprestamo` (`codp`, `fecha`, `fini`, `ffin`, `tipopres`, `estado`, `ci`, `login`) VALUES
(1, '2026-12-10', '2026-12-10', '2026-12-17', 1, 0, 7654321, 'admin'),
(2, '2026-12-10', '2026-12-10', '2026-12-17', 1, 1, 7654321, 'admin'),
(3, '2026-12-10', '2026-12-10', '2026-12-12', 1, 1, 1234567, 'admin'),
(4, '2026-12-10', '2026-12-10', '2026-12-12', 1, 1, 10661266, 'linda');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `personas`
--

CREATE TABLE `personas` (
  `codper` int(11) NOT NULL,
  `nombre` varchar(60) NOT NULL,
  `ap` varchar(40) DEFAULT NULL,
  `am` varchar(40) DEFAULT NULL,
  `genero` varchar(1) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1,
  `tipoper` varchar(1) NOT NULL,
  `foto` varchar(40) DEFAULT NULL
) ;

--
-- Volcado de datos para la tabla `personas`
--

INSERT INTO `personas` (`codper`, `nombre`, `ap`, `am`, `genero`, `estado`, `tipoper`, `foto`) VALUES
(1, 'Vivian', 'Mercado', 'Villa', 'F', 1, 'A', NULL),
(2, 'Estudiante', 'Demo', 'Uno', 'M', 1, 'P', NULL),
(3, 'linda', 'mercado', 'villa', 'F', 1, 'P', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `prestamos`
--

CREATE TABLE `prestamos` (
  `codpre` int(11) NOT NULL,
  `codinv` int(11) NOT NULL,
  `codper` int(11) NOT NULL,
  `fecha_prestamo` date NOT NULL,
  `fecha_devolucion` date NOT NULL,
  `fecha_entrega` date DEFAULT NULL,
  `per_resp` varchar(15) NOT NULL,
  `per_entrega` varchar(15) DEFAULT NULL,
  `estado` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `procesos`
--

CREATE TABLE `procesos` (
  `codp` int(11) NOT NULL,
  `nombre` varchar(40) NOT NULL,
  `enlace` varchar(60) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `procesos`
--

INSERT INTO `procesos` (`codp`, `nombre`, `enlace`, `estado`) VALUES
(1, 'Personal', '/personal', 1),
(2, 'Roles', '/roles', 1),
(3, 'Usuario - Roles', '/usuario-roles', 1),
(4, 'Menus', '/menus', 1),
(5, 'Procesos', '/procesos', 1),
(6, 'Menu - Procesos', '/menu-procesos', 1),
(7, 'Rol - Menus', '/rol-menus', 1),
(8, 'Areas', '/areas', 1),
(9, 'Editoriales', '/editoriales', 1),
(10, 'Tipos', '/tipos', 1),
(11, 'Autores', '/autores', 1),
(12, 'Textos', '/textos', 1),
(13, 'Ejemplares', '/ejemplares', 1),
(14, 'Busqueda Ejemplares', '/busqueda-ejemplares', 1),
(15, 'Prestamos', '/prestamos', 1),
(16, 'Devoluciones', '/devoluciones', 1),
(17, 'Anular Devoluciones', '/anulacion-devoluciones', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

CREATE TABLE `roles` (
  `codr` int(11) NOT NULL,
  `nombre` varchar(40) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`codr`, `nombre`, `estado`) VALUES
(1, 'ADMIN', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `rolme`
--

CREATE TABLE `rolme` (
  `codr` int(11) NOT NULL,
  `codm` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `rolme`
--

INSERT INTO `rolme` (`codr`, `codm`) VALUES
(1, 1),
(1, 2),
(1, 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `rolusu`
--

CREATE TABLE `rolusu` (
  `codr` int(11) NOT NULL,
  `login` varchar(15) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `rolusu`
--

INSERT INTO `rolusu` (`codr`, `login`) VALUES
(1, 'admin'),
(1, 'linda');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `telefonos`
--

CREATE TABLE `telefonos` (
  `codper` int(11) NOT NULL,
  `numero` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `textos`
--

CREATE TABLE `textos` (
  `codt` int(11) NOT NULL,
  `titulo` varchar(150) NOT NULL,
  `resumen` varchar(1000) DEFAULT NULL,
  `isbn` varchar(20) DEFAULT NULL,
  `edicion` int(11) DEFAULT NULL,
  `fechapub` date DEFAULT NULL,
  `coda` int(11) NOT NULL,
  `code` int(11) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `textos`
--

INSERT INTO `textos` (`codt`, `titulo`, `resumen`, `isbn`, `edicion`, `fechapub`, `coda`, `code`, `estado`) VALUES
(1, 'Cálculo I', 'Libro de prueba', '978-0000000001', 1, '2020-01-01', 2, 1, 1),
(2, 'Álgebra Lineal', 'Libro de prueba', '978-0000000002', 1, '2019-01-01', 1, 1, 1),
(3, 'Programación en Java', 'Libro de prueba', '978-0000000003', 2, '2021-01-01', 3, 2, 1),
(4, 'Bases de Datos', 'Libro de prueba', '978-0000000004', 3, '2020-01-01', 3, 3, 1),
(5, 'Física General', 'Libro de prueba', '978-0000000005', 1, '2018-01-01', 4, 2, 1),
(6, 'Cálculo II', 'Libro de prueba', '978-0000000006', 1, '2020-06-01', 1, 1, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipos`
--

CREATE TABLE `tipos` (
  `codtipo` int(11) NOT NULL,
  `nombre` varchar(40) NOT NULL,
  `estado` int(11) NOT NULL DEFAULT 1,
  `sw` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipotex`
--

CREATE TABLE `tipotex` (
  `codt` int(11) NOT NULL,
  `codtipo` int(11) NOT NULL,
  `docum` varchar(200) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id` int(11) NOT NULL,
  `username` varchar(20) NOT NULL,
  `password` varchar(200) NOT NULL,
  `nombre_completo` varchar(60) NOT NULL,
  `rol` varchar(20) NOT NULL,
  `enabled` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `login` varchar(15) NOT NULL,
  `passwd` varchar(200) NOT NULL,
  `estado` int(11) NOT NULL,
  `codper` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`login`, `passwd`, `estado`, `codper`) VALUES
('admin', '$2a$10$ZqdtVVEZDNmOLRqKUP8g7uvgBJQmTgrtSnIOcLIWrmucTdu.XnzgC', 1, 1),
('estudiante', '$2a$10$tk2rvTnkqhPxABmq/Xm3ZuK.LwwDLCfcNtOc1jFaSYpl4VdqMf/XG', 1, 2),
('linda', '$2a$10$3xhcAyriHgWQKwLkyq3fFOzJDZV4M2hoKmKlTWUoVlhOKaR8v0iba', 1, 3);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `areas`
--
ALTER TABLE `areas`
  ADD PRIMARY KEY (`coda`);

--
-- Indices de la tabla `autores`
--
ALTER TABLE `autores`
  ADD PRIMARY KEY (`coda`);

--
-- Indices de la tabla `datos`
--
ALTER TABLE `datos`
  ADD PRIMARY KEY (`ci`),
  ADD KEY `datos_codper_fkey` (`codper`);

--
-- Indices de la tabla `ddevol`
--
ALTER TABLE `ddevol`
  ADD PRIMARY KEY (`codd`,`codinv`),
  ADD KEY `ddevol_codinv_fkey` (`codinv`);

--
-- Indices de la tabla `dprestamo`
--
ALTER TABLE `dprestamo`
  ADD PRIMARY KEY (`codp`,`codinv`),
  ADD KEY `dprestamo_codinv_fkey` (`codinv`);

--
-- Indices de la tabla `editoriales`
--
ALTER TABLE `editoriales`
  ADD PRIMARY KEY (`code`);

--
-- Indices de la tabla `ejemplares`
--
ALTER TABLE `ejemplares`
  ADD PRIMARY KEY (`codinv`),
  ADD KEY `ejemplares_codt_fkey` (`codt`),
  ADD KEY `ejemplares_per_resp_fkey` (`per_resp`),
  ADD KEY `ejemplares_per_anula_fkey` (`per_anula`);

--
-- Indices de la tabla `escriben`
--
ALTER TABLE `escriben`
  ADD PRIMARY KEY (`coda`,`codt`),
  ADD KEY `escriben_codt_fkey` (`codt`);

--
-- Indices de la tabla `mdevol`
--
ALTER TABLE `mdevol`
  ADD PRIMARY KEY (`codd`),
  ADD KEY `mdevol_login_fkey` (`login`),
  ADD KEY `mdevol_codp_fkey` (`codp`);

--
-- Indices de la tabla `menus`
--
ALTER TABLE `menus`
  ADD PRIMARY KEY (`codm`);

--
-- Indices de la tabla `mepro`
--
ALTER TABLE `mepro`
  ADD PRIMARY KEY (`codm`,`codp`),
  ADD KEY `mepro_codp_fkey` (`codp`);

--
-- Indices de la tabla `mprestamo`
--
ALTER TABLE `mprestamo`
  ADD PRIMARY KEY (`codp`),
  ADD KEY `mprestamo_ci_fkey` (`ci`),
  ADD KEY `mprestamo_login_fkey` (`login`);

--
-- Indices de la tabla `personas`
--
ALTER TABLE `personas`
  ADD PRIMARY KEY (`codper`);

--
-- Indices de la tabla `prestamos`
--
ALTER TABLE `prestamos`
  ADD PRIMARY KEY (`codpre`),
  ADD KEY `prestamos_codinv_fkey` (`codinv`),
  ADD KEY `prestamos_codper_fkey` (`codper`),
  ADD KEY `prestamos_per_resp_fkey` (`per_resp`),
  ADD KEY `prestamos_per_entrega_fkey` (`per_entrega`);

--
-- Indices de la tabla `procesos`
--
ALTER TABLE `procesos`
  ADD PRIMARY KEY (`codp`);

--
-- Indices de la tabla `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`codr`);

--
-- Indices de la tabla `rolme`
--
ALTER TABLE `rolme`
  ADD PRIMARY KEY (`codr`,`codm`),
  ADD KEY `rolme_codm_fkey` (`codm`);

--
-- Indices de la tabla `rolusu`
--
ALTER TABLE `rolusu`
  ADD PRIMARY KEY (`codr`,`login`),
  ADD KEY `rolusu_login_fkey` (`login`);

--
-- Indices de la tabla `telefonos`
--
ALTER TABLE `telefonos`
  ADD PRIMARY KEY (`codper`,`numero`);

--
-- Indices de la tabla `textos`
--
ALTER TABLE `textos`
  ADD PRIMARY KEY (`codt`),
  ADD KEY `textos_coda_fkey` (`coda`),
  ADD KEY `textos_code_fkey` (`code`);

--
-- Indices de la tabla `tipos`
--
ALTER TABLE `tipos`
  ADD PRIMARY KEY (`codtipo`);

--
-- Indices de la tabla `tipotex`
--
ALTER TABLE `tipotex`
  ADD PRIMARY KEY (`codt`,`codtipo`),
  ADD KEY `tipotex_codtipo_fkey` (`codtipo`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`login`),
  ADD KEY `usuarios_codper_fkey` (`codper`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `areas`
--
ALTER TABLE `areas`
  MODIFY `coda` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `autores`
--
ALTER TABLE `autores`
  MODIFY `coda` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `editoriales`
--
ALTER TABLE `editoriales`
  MODIFY `code` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `ejemplares`
--
ALTER TABLE `ejemplares`
  MODIFY `codinv` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT de la tabla `mdevol`
--
ALTER TABLE `mdevol`
  MODIFY `codd` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `menus`
--
ALTER TABLE `menus`
  MODIFY `codm` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `mprestamo`
--
ALTER TABLE `mprestamo`
  MODIFY `codp` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `personas`
--
ALTER TABLE `personas`
  MODIFY `codper` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `prestamos`
--
ALTER TABLE `prestamos`
  MODIFY `codpre` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `procesos`
--
ALTER TABLE `procesos`
  MODIFY `codp` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT de la tabla `roles`
--
ALTER TABLE `roles`
  MODIFY `codr` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `textos`
--
ALTER TABLE `textos`
  MODIFY `codt` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `tipos`
--
ALTER TABLE `tipos`
  MODIFY `codtipo` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `datos`
--
ALTER TABLE `datos`
  ADD CONSTRAINT `datos_codper_fkey` FOREIGN KEY (`codper`) REFERENCES `personas` (`codper`);

--
-- Filtros para la tabla `ddevol`
--
ALTER TABLE `ddevol`
  ADD CONSTRAINT `ddevol_codd_fkey` FOREIGN KEY (`codd`) REFERENCES `mdevol` (`codd`),
  ADD CONSTRAINT `ddevol_codinv_fkey` FOREIGN KEY (`codinv`) REFERENCES `ejemplares` (`codinv`);

--
-- Filtros para la tabla `dprestamo`
--
ALTER TABLE `dprestamo`
  ADD CONSTRAINT `dprestamo_codinv_fkey` FOREIGN KEY (`codinv`) REFERENCES `ejemplares` (`codinv`),
  ADD CONSTRAINT `dprestamo_codp_fkey` FOREIGN KEY (`codp`) REFERENCES `mprestamo` (`codp`);

--
-- Filtros para la tabla `ejemplares`
--
ALTER TABLE `ejemplares`
  ADD CONSTRAINT `ejemplares_codt_fkey` FOREIGN KEY (`codt`) REFERENCES `textos` (`codt`),
  ADD CONSTRAINT `ejemplares_per_anula_fkey` FOREIGN KEY (`per_anula`) REFERENCES `usuarios` (`login`),
  ADD CONSTRAINT `ejemplares_per_resp_fkey` FOREIGN KEY (`per_resp`) REFERENCES `usuarios` (`login`);

--
-- Filtros para la tabla `escriben`
--
ALTER TABLE `escriben`
  ADD CONSTRAINT `escriben_coda_fkey` FOREIGN KEY (`coda`) REFERENCES `autores` (`coda`),
  ADD CONSTRAINT `escriben_codt_fkey` FOREIGN KEY (`codt`) REFERENCES `textos` (`codt`);

--
-- Filtros para la tabla `mdevol`
--
ALTER TABLE `mdevol`
  ADD CONSTRAINT `mdevol_codp_fkey` FOREIGN KEY (`codp`) REFERENCES `mprestamo` (`codp`),
  ADD CONSTRAINT `mdevol_login_fkey` FOREIGN KEY (`login`) REFERENCES `usuarios` (`login`);

--
-- Filtros para la tabla `mepro`
--
ALTER TABLE `mepro`
  ADD CONSTRAINT `mepro_codm_fkey` FOREIGN KEY (`codm`) REFERENCES `menus` (`codm`),
  ADD CONSTRAINT `mepro_codp_fkey` FOREIGN KEY (`codp`) REFERENCES `procesos` (`codp`);

--
-- Filtros para la tabla `mprestamo`
--
ALTER TABLE `mprestamo`
  ADD CONSTRAINT `mprestamo_ci_fkey` FOREIGN KEY (`ci`) REFERENCES `datos` (`ci`),
  ADD CONSTRAINT `mprestamo_login_fkey` FOREIGN KEY (`login`) REFERENCES `usuarios` (`login`);

--
-- Filtros para la tabla `prestamos`
--
ALTER TABLE `prestamos`
  ADD CONSTRAINT `prestamos_codinv_fkey` FOREIGN KEY (`codinv`) REFERENCES `ejemplares` (`codinv`),
  ADD CONSTRAINT `prestamos_codper_fkey` FOREIGN KEY (`codper`) REFERENCES `personas` (`codper`),
  ADD CONSTRAINT `prestamos_per_entrega_fkey` FOREIGN KEY (`per_entrega`) REFERENCES `usuarios` (`login`),
  ADD CONSTRAINT `prestamos_per_resp_fkey` FOREIGN KEY (`per_resp`) REFERENCES `usuarios` (`login`);

--
-- Filtros para la tabla `rolme`
--
ALTER TABLE `rolme`
  ADD CONSTRAINT `rolme_codm_fkey` FOREIGN KEY (`codm`) REFERENCES `menus` (`codm`),
  ADD CONSTRAINT `rolme_codr_fkey` FOREIGN KEY (`codr`) REFERENCES `roles` (`codr`);

--
-- Filtros para la tabla `rolusu`
--
ALTER TABLE `rolusu`
  ADD CONSTRAINT `rolusu_codr_fkey` FOREIGN KEY (`codr`) REFERENCES `roles` (`codr`),
  ADD CONSTRAINT `rolusu_login_fkey` FOREIGN KEY (`login`) REFERENCES `usuarios` (`login`);

--
-- Filtros para la tabla `telefonos`
--
ALTER TABLE `telefonos`
  ADD CONSTRAINT `telefonos_codper_fkey` FOREIGN KEY (`codper`) REFERENCES `personas` (`codper`);

--
-- Filtros para la tabla `textos`
--
ALTER TABLE `textos`
  ADD CONSTRAINT `textos_coda_fkey` FOREIGN KEY (`coda`) REFERENCES `areas` (`coda`),
  ADD CONSTRAINT `textos_code_fkey` FOREIGN KEY (`code`) REFERENCES `editoriales` (`code`);

--
-- Filtros para la tabla `tipotex`
--
ALTER TABLE `tipotex`
  ADD CONSTRAINT `tipotex_codt_fkey` FOREIGN KEY (`codt`) REFERENCES `textos` (`codt`),
  ADD CONSTRAINT `tipotex_codtipo_fkey` FOREIGN KEY (`codtipo`) REFERENCES `tipos` (`codtipo`);

--
-- Filtros para la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD CONSTRAINT `usuarios_codper_fkey` FOREIGN KEY (`codper`) REFERENCES `personas` (`codper`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
