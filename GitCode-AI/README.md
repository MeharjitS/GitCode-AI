# GitCode AI

Interfaz web estática para un asistente de programación. Esta primera versión es una **demo de interfaz**: todavía no se conecta a ningún modelo de IA.

## Archivos

- `index.html`: estructura de la aplicación.
- `assets/css/style.css`: estilos y diseño adaptable.
- `assets/js/app.js`: interacción de la interfaz.
- `assets/js/chat.js`: gestión de conversaciones.
- `assets/js/storage.js`: historial local en el navegador.

## Publicar con GitHub Pages

1. Abre **Settings** del repositorio.
2. Entra en **Pages**.
3. En **Build and deployment**, selecciona `Deploy from a branch`.
4. Selecciona la rama `main` y la carpeta `/ (root)`.
5. Guarda y espera a que GitHub publique la página.

La dirección habitual será `https://meharjits.github.io/GitCode-AI/`.

## Estado y seguridad

- No se incluyen claves API, contraseñas ni credenciales.
- El historial se guarda en el almacenamiento local del navegador donde se utiliza.
- La interfaz no ejecuta código introducido por el usuario.
- La conexión a un modelo remoto se añadirá únicamente cuando se elija un proveedor permitido y se pueda proteger la clave en un backend.

## Importante

GitHub Pages sirve archivos estáticos. No ejecuta modelos de IA ni oculta secretos. No pongas claves API en JavaScript, HTML ni en el repositorio.
