# Sistema de Control e Inventario Bibliotecario
Proyecto de Taller I — UAJMS 2026

Sistema web y app móvil para gestionar una biblioteca: textos, ejemplares, préstamos, devoluciones y seguridad (usuarios, roles y menús).

## Estructura
| Carpeta | Contenido |
|---|---|
| `biblioteca/` | Backend (Spring Boot 4, JPA, JWT, Java 25) — puerto 8081 |
| `bibliotecafrontend/` | Frontend web (Angular) — puerto 4200 |
| `biblioteca-movil/` | App móvil (Capacitor) — login y lista de préstamos del usuario |
| `base-de-datos/` | Script SQL de la base `script_biblioteca_mysql` (MySQL/MariaDB) |
| `app-debug.apk` | APK listo para instalar |

## Cómo ejecutarlo
1. **Base de datos:** encender MySQL en XAMPP, importar el script de `base-de-datos/` en phpMyAdmin.
2. **Backend:** abrir `biblioteca/` en VS Code y ejecutar `BibliotecaApplication` (o `mvnw.cmd spring-boot:run`). Configuración en `src/main/resources/application.properties`.
3. **Frontend:** en `bibliotecafrontend/` ejecutar `npm install` y `ng serve`; abrir http://localhost:4200
4. **Móvil:** instalar `app-debug.apk`. En "⚙ Servidor" poner `http://IP-DE-LA-PC:8081` (misma red Wi-Fi). Detalles en `biblioteca-movil/README.md`.

## Usuarios de prueba
| Usuario | Contraseña | Uso |
|---|---|---|
| `admin` | `admin123` | Administrador (web) |
| `estudiante` | `admin123` | Estudiante con CI 7654321 (app móvil) |
