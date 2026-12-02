# Producción y ventas (PWA)

App instalable para PC y celular. Los datos se guardan en el dispositivo y se sincronizan con una carpeta oculta del Google Drive de quien la usa. No necesita servidor.

## 1. Publicar la app en GitHub Pages (gratis)

1. Crear una cuenta en github.com, si no hay una.
2. Crear un repositorio **público** llamado `produccion-ventas`. El código queda público, pero los datos no: viven en el dispositivo y en el Drive del usuario.
3. En el repositorio: **Add file > Upload files** y subir todo el contenido de esta carpeta (incluida la carpeta `icons`).
4. **Settings > Pages**: en *Source* elegir **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guardar.
5. En uno o dos minutos la app queda en `https://USUARIO.github.io/produccion-ventas/`.

## 2. Habilitar la sincronización con Google Drive

1. Entrar a https://console.cloud.google.com con la cuenta de Google que vaya a administrar esto y crear un proyecto nuevo (por ejemplo *Produccion Ventas*).
2. **APIs y servicios > Biblioteca**: buscar **Google Drive API** y tocar **Habilitar**.
3. **Google Auth Platform** (pantalla de consentimiento OAuth):
   - Tipo de usuario: **Externo**. Completar nombre de la app y email de contacto.
   - **Público**: dejarla en modo **Prueba** y agregar como *usuario de prueba* el Gmail que va a usar la app.
   - **Acceso a los datos**: agregar el permiso `https://www.googleapis.com/auth/drive.appdata`. Solo permite ver los archivos que crea esta app, no el resto del Drive.
4. **Clientes > Crear cliente**: tipo **Aplicación web**. En *Orígenes autorizados de JavaScript* agregar `https://USUARIO.github.io` (sin la ruta del repositorio). No hace falta URI de redirección.
5. Copiar el **ID de cliente** (termina en `.apps.googleusercontent.com`).
6. En GitHub, editar `config.js` y pegarlo entre las comillas de `googleClientId`.

Al conectar por primera vez, Google muestra un aviso de app no verificada porque está en modo prueba: tocar **Continuar**. Es lo esperado y no requiere verificación mientras el usuario esté en la lista de prueba.

## 3. Instalar

- **Android (Chrome):** abrir el link, menú ⋮ > **Instalar app** o **Agregar a pantalla principal**.
- **iPhone (Safari):** botón Compartir > **Agregar a inicio**.
- **PC (Chrome o Edge):** ícono de instalar en la barra de direcciones.

## 4. Pasar los datos del prototipo

1. En el prototipo de Claude, tocar **Exportar respaldo** (arriba a la derecha) y guardar el archivo `.json`.
2. En la app nueva: **Más > Datos > Importar respaldo** y elegir ese archivo.
3. Tocar **Sincronizar** para subirlo a Drive.
4. En el otro dispositivo, abrir la app, entrar con la misma cuenta de Google y tocar **Sincronizar**: baja los datos.

## Uso diario

- Al abrir la app, sincroniza sola si la sesión de Google sigue activa (dura una hora). Si arriba dice **Tocá Sincronizar**, tocalo antes de cargar datos.
- Después de cada operación se sube sola a Drive a los pocos segundos. Si arriba dice **Cambios sin subir**, tocá **Sincronizar** antes de pasar al otro dispositivo.
- Funciona sin internet: los cambios quedan pendientes y se suben al recuperar conexión.
- Si los dos dispositivos tienen cambios distintos sin sincronizar, la app pregunta cuál versión conservar. La otra queda guardada como respaldo en Drive.
- Drive guarda un respaldo por día de los últimos 15 días. En **Más > Datos** se puede exportar una copia en archivo en cualquier momento.

## Actualizar la app

Subir los archivos nuevos al repositorio y cambiar `VERSION` en `sw.js` (por ejemplo de `v1` a `v2`), así los dispositivos instalados toman la versión nueva.
