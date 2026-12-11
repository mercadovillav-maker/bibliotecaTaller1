# App móvil - Biblioteca (UAJMS 2026)

Cumple la sección 8 del proyecto:
- 8.1 Login (usa la API `POST /auth/login` del backend)
- 8.2 Lista de préstamos del usuario; al tocar uno se despliegan sus libros
  (usa `GET /prestamos/mis-prestamos` con el token JWT)

Es una app web simple (HTML/CSS/JS, sin frameworks) empaquetada como APK con Capacitor.

## 1. Probarla primero en el navegador (sin APK)
```
cd biblioteca-movil
npm install
npx serve www -l 8100
```
Abre http://localhost:8100. En "⚙ Servidor" deja `http://localhost:8081`.

## 2. Probarla en el celular (misma red Wi-Fi que la laptop)
1. En CMD de la laptop: `ipconfig` -> anota la "Dirección IPv4" (ej. 192.168.1.15).
2. Permite el puerto 8081 en el Firewall de Windows (red privada) o el celular no podrá conectarse.
3. En la app, "⚙ Servidor": `http://192.168.1.15:8081`.

## 3. Generar el APK
Requiere Android Studio (trae su propio JDK; no uses el JDK 25 del sistema para compilar Android).
```
npm install
npx cap add android
```
Abre `android/app/src/main/AndroidManifest.xml` y en la etiqueta `<application ...` agrega:
```
android:usesCleartextTraffic="true"
```
(necesario porque el backend usa http y no https). Luego:
```
npx cap sync android
npx cap open android
```
En Android Studio: **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`. Pásalo al celular e instálalo
(permite "instalar apps de orígenes desconocidos").

Si cambias algo en `www/`, repite `npx cap sync android` antes de volver a generar el APK.
