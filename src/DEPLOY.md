# 🚀 Guía de Deploy en Netlify

Esta guía te ayudará a subir BEATLY a Netlify paso a paso.

## Método 1: Deploy desde GitHub (Recomendado)

### Paso 1: Subir código a GitHub

1. Crea un nuevo repositorio en GitHub
2. Inicializa git en tu proyecto local:
\`\`\`bash
git init
git add .
git commit -m "Initial commit - BEATLY app"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/beatly.git
git push -u origin main
\`\`\`

### Paso 2: Conectar con Netlify

1. Ve a [netlify.com](https://www.netlify.com) y crea una cuenta (gratis)
2. Click en "Add new site" → "Import an existing project"
3. Selecciona "GitHub" y autoriza Netlify
4. Busca tu repositorio "beatly"
5. Configuración:
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click en "Deploy site"

### Paso 3: Esperar el deploy

- Netlify construirá y desplegará tu sitio automáticamente
- Recibirás una URL como: `https://random-name-123456.netlify.app`
- Puedes cambiar el nombre en: Site settings → Domain management

---

## Método 2: Deploy Manual (Drag & Drop)

### Paso 1: Construir el proyecto

\`\`\`bash
npm install
npm run build
\`\`\`

Esto creará una carpeta `dist/` con todos los archivos estáticos.

### Paso 2: Subir a Netlify

1. Ve a [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arrastra la carpeta `dist` a la zona de drop
3. ¡Listo! Tu sitio estará online en segundos

**Nota**: Con este método, los cambios no se actualizan automáticamente. Deberás repetir el proceso cada vez que hagas cambios.

---

## Método 3: Deploy desde CLI

### Paso 1: Instalar Netlify CLI

\`\`\`bash
npm install -g netlify-cli
\`\`\`

### Paso 2: Login en Netlify

\`\`\`bash
netlify login
\`\`\`

Esto abrirá tu navegador para autorizar la CLI.

### Paso 3: Construir el proyecto

\`\`\`bash
npm run build
\`\`\`

### Paso 4: Deploy

**Deploy de prueba** (preview):
\`\`\`bash
netlify deploy
\`\`\`

Cuando te pregunte por el "Publish directory", escribe: `dist`

**Deploy a producción**:
\`\`\`bash
netlify deploy --prod
\`\`\`

---

## ⚙️ Configuración Avanzada

### Cambiar el nombre del sitio

1. Ve a tu sitio en Netlify Dashboard
2. Site settings → Domain management
3. Click en "Options" → "Edit site name"
4. Cambia `random-name-123456` por `beatly-app` (si está disponible)
5. Tu sitio ahora será: `https://beatly-app.netlify.app`

### Configurar dominio personalizado

1. Compra un dominio (ej: beatly.com)
2. En Netlify: Site settings → Domain management
3. Click en "Add custom domain"
4. Sigue las instrucciones para configurar los DNS

### Variables de entorno (para futuras integraciones)

Cuando integres Spotify, Ticketmaster, etc:

1. Site settings → Environment variables
2. Add variable:
   - `VITE_SPOTIFY_CLIENT_ID`: tu client ID
   - `VITE_TICKETMASTER_API_KEY`: tu API key
3. Redeploy para aplicar los cambios

---

## 🔄 Updates Automáticos

Si conectaste GitHub:

1. Haz cambios en tu código local
2. Commit y push:
\`\`\`bash
git add .
git commit -m "Descripción de cambios"
git push
\`\`\`
3. Netlify detectará los cambios y redesplegará automáticamente

---

## 📊 Verificar el Deploy

Después del deploy, verifica:

- ✅ El sitio carga correctamente
- ✅ La navegación entre pantallas funciona
- ✅ Los estilos se ven correctamente
- ✅ Las animaciones funcionan
- ✅ El logo es descargable
- ✅ La versión móvil se ve bien en dispositivos

---

## 🐛 Solución de Problemas

### Error: "Build failed"

**Problema**: El comando de build falló.

**Solución**:
1. Verifica que `npm run build` funciona localmente
2. Revisa los logs de Netlify para ver el error exacto
3. Asegúrate de que todas las dependencias estén en `package.json`

### Error: Página en blanco

**Problema**: El sitio despliega pero muestra una página blanca.

**Solución**:
1. Verifica que el "Publish directory" sea `dist`
2. Revisa la consola del navegador (F12) para ver errores
3. Asegúrate de que `netlify.toml` existe en la raíz del proyecto

### Error: Rutas no funcionan

**Problema**: Al recargar una ruta, aparece error 404.

**Solución**: El archivo `netlify.toml` ya está configurado con las redirecciones necesarias. Si el error persiste, verifica que el archivo esté en la raíz del proyecto.

---

## 📱 Testing en Dispositivos

Para probar en móvil:

1. Netlify te dará una URL como: `https://beatly-app.netlify.app`
2. Abre esa URL en tu smartphone
3. Navega por todas las pantallas
4. Verifica que la navegación inferior funciona
5. Prueba el logo y las descargas

---

## 🎉 ¡Listo!

Tu aplicación BEATLY ahora está online y accesible desde cualquier lugar del mundo.

### Próximos pasos:

1. Comparte la URL con amigos para feedback
2. Monitorea el tráfico en Netlify Analytics
3. Implementa las integraciones de Spotify y Ticketmaster
4. Añade más funcionalidades según el roadmap

**URL de ejemplo**: `https://beatly-app.netlify.app`

---

¿Necesitas ayuda? Revisa la [documentación oficial de Netlify](https://docs.netlify.com)
