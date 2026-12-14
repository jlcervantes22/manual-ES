# Kouchea × Plan International El Salvador · Presentación web

Presentación interactiva de 8 pantallas que explica la propuesta de Kouchea (matemáticas con IA para niñas y niños de 6 a 12 años) y el trabajo con Plan International El Salvador. Funciona en computadora, tableta y celular. No necesita instalar nada ni conexión a servicios externos.

## Qué contiene

```
index.html      Estructura y textos de la presentación
styles.css      Estilos visuales (colores, tipografía, adaptación a móviles y tabletas)
app.js          Navegación y animaciones (flechas, pestañas, carruseles, ampliación de capturas)
assets/img/     Imágenes, logos, capturas de la plataforma y banderas
assets/fonts/   Tipografía Poppins (licencia libre SIL OFL, incluida)
.nojekyll       Archivo vacío que evita problemas al publicar en GitHub Pages
```

Recursos externos: **ninguno**. La tipografía Poppins viene incluida en `assets/fonts/`, por lo que la presentación no depende de Google Fonts ni de otro servicio. El texto del cuerpo usa Gill Sans o Calibri si el dispositivo los tiene (como en el manual de marca) y, si no, una tipografía similar del sistema.

## Publicar en GitHub Pages (sin escribir código)

1. Entra a github.com e inicia sesión. Pulsa **New** para crear un repositorio nuevo (por ejemplo `kouchea-el-salvador`).
2. En la página del repositorio elige **uploading an existing file**. Descomprime este ZIP en tu computadora y arrastra **todo el contenido de la carpeta** (incluida la carpeta `assets` y el archivo `.nojekyll`). Pulsa **Commit changes**.
3. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Pulsa **Save**.
4. Espera uno o dos minutos. GitHub mostrará el enlace, con esta forma: `https://TU-USUARIO.github.io/kouchea-el-salvador/`.

Importante: en un repositorio público cualquier persona con el enlace puede ver la presentación y los archivos. Revisa que sea lo que quieres compartir.

## Publicar en cPanel

1. Entra al **Administrador de archivos** y abre `public_html` (o la carpeta del dominio o subdominio).
2. Crea una carpeta, por ejemplo `el-salvador`, y sube el ZIP dentro de ella. Usa **Extract** para descomprimirlo.
3. Verifica que `index.html` quede directamente dentro de esa carpeta. La presentación se verá en `https://tu-dominio.com/el-salvador/`.

## Cómo actualizar

- **Cambiar una imagen:** sustituye el archivo de `assets/img/` por otro **con el mismo nombre** y mismo formato. En GitHub: abre la carpeta, **Add file → Upload files** y confirma. En cPanel: sube el archivo y acepta reemplazar.
- **Cambiar un texto:** abre `index.html` (en GitHub, con el icono del lápiz), busca el texto, edítalo y confirma.
- GitHub Pages tarda uno o dos minutos en reflejar los cambios. Si no los ves, recarga sin caché (Ctrl + Shift + R en computadora).

## Pendientes de revisión de contenido (no técnicos)

- La cifra de alineación curricular (88 %) proviene de un análisis del 4 de septiembre de 2026; conviene confirmar su vigencia si pasan más de tres meses.
- Confirmar la licencia de uso de la foto de fondo del volcán y del lago (`assets/img/coatepeque.jpg` y `assets/img/cierre-fondo.jpg`) si la presentación se difunde más allá de reuniones institucionales.
- El título de la pestaña del navegador dice "Kouchea · El Salvador · Muestra". Se puede cambiar en la línea `<title>` de `index.html`.
- Si no quieres que Google encuentre la página, agrega en `index.html`, dentro de `<head>`, la línea `<meta name="robots" content="noindex">`.
