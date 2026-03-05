# BEATLY - Conecta con personas para ir a conciertos

![BEATLY Logo](https://via.placeholder.com/800x200/9333ea/ffffff?text=BEATLY)

## 🎵 Descripción del Proyecto

**BEATLY** es una aplicación web innovadora que conecta personas con gustos musicales similares para asistir a conciertos y festivales juntos. Resuelve el problema de ir solo a eventos musicales ofreciendo una plataforma segura para encontrar compañía.

### ✨ Características Principales

- **Match Musical**: Conecta con personas basándose en compatibilidad musical
- **Integración con Spotify**: Sincroniza tus artistas favoritos automáticamente
- **Sistema de Crews**: Crea grupos de 3-4 personas para mayor seguridad
- **Verificación de Perfiles**: Sistema de verificación para aumentar la confianza
- **Chat Integrado**: Comunicación segura sin compartir números de teléfono
- **Valoraciones**: Sistema de reseñas post-concierto tipo Uber
- **Vibes de Concierto**: Etiquetas para definir tu estilo (Front Row, Mosh Pit, Bar Lover, etc.)
- **Feed de Eventos**: Descubre conciertos cerca de ti con información en tiempo real

### 🎯 Modelo de Negocio

- **Freemium**: Funcionalidades básicas gratuitas con opciones premium
- **Comisiones**: Por gestión de entradas directamente desde la app
- **Partnerships**: Acuerdos con festivales y salas de conciertos
- **Premium Features**: Ver quién te ha dado like, filtros avanzados, etc.

## 🚀 Tecnologías Utilizadas

- **React** con TypeScript
- **Tailwind CSS v4** para estilos
- **Motion (Framer Motion)** para animaciones
- **Lucide React** para iconos
- **Vite** como bundler

## 📱 Vistas Disponibles

### Vista Móvil
- **Home**: Feed de eventos con sistema de matches
- **Buscar**: Exploración por géneros, ciudades y festivales
- **Matches**: Conexiones con otros usuarios
- **Chats**: Sistema de mensajería con crews
- **Perfil**: Gestión de perfil con verificación y reseñas

### Vista Desktop
- Layout a 3 columnas optimizado para web
- Acciones rápidas y gestión de crews
- Feed ampliado de eventos
- Panel de trending y matches

## 🛠️ Instalación y Configuración

### Prerequisitos
- Node.js 18+ 
- npm o yarn

### Pasos para desarrollo local

1. Clona el repositorio
\`\`\`bash
git clone <tu-repositorio>
cd beatly
\`\`\`

2. Instala las dependencias
\`\`\`bash
npm install
\`\`\`

3. Inicia el servidor de desarrollo
\`\`\`bash
npm run dev
\`\`\`

4. Abre tu navegador en `http://localhost:5173`

## 🌐 Deploy en Netlify

### Opción 1: Desde la interfaz web de Netlify

1. Sube tu código a GitHub/GitLab/Bitbucket
2. Conecta tu repositorio en [netlify.com](https://netlify.com)
3. Configuración de build:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Haz click en "Deploy site"

### Opción 2: Desde la línea de comandos

1. Instala Netlify CLI
\`\`\`bash
npm install -g netlify-cli
\`\`\`

2. Construye el proyecto
\`\`\`bash
npm run build
\`\`\`

3. Deploy
\`\`\`bash
netlify deploy --prod --dir=dist
\`\`\`

### Opción 3: Drag & Drop

1. Ejecuta `npm run build`
2. Ve a [app.netlify.com/drop](https://app.netlify.com/drop)
3. Arrastra la carpeta `dist` a la zona de drop

## 📁 Estructura del Proyecto

\`\`\`
/
├── components/
│   ├── BeatlyLogo.tsx          # Logo animado
│   ├── LogoDownload.tsx        # Sistema de descarga de logos
│   ├── MobileApp.tsx           # Contenedor app móvil
│   ├── DesktopApp.tsx          # Contenedor app web
│   ├── mobile/
│   │   ├── MobileHome.tsx      # Pantalla principal móvil
│   │   ├── MobileProfile.tsx   # Perfil de usuario
│   │   ├── MobileCrewChat.tsx  # Chat de grupos
│   │   ├── MobileMatches.tsx   # Sistema de matches
│   │   └── MobileSearch.tsx    # Búsqueda de eventos
│   └── desktop/
│       └── DesktopHome.tsx     # Pantalla principal web
├── styles/
│   └── globals.css             # Estilos globales con Tailwind
├── App.tsx                     # Componente principal
├── main.tsx                    # Entry point
└── index.html                  # HTML base
\`\`\`

## 🎨 Sistema de Diseño

### Colores
- **Rosa**: #ec4899 (pink-500)
- **Púrpura**: #a855f7 (purple-500)
- **Azul**: #3b82f6 (blue-500)
- **Verde** (Spotify): #22c55e (green-500)

### Gradientes
\`\`\`css
from-pink-500 to-purple-500
from-purple-500 to-blue-500
from-pink-400 via-purple-400 to-blue-400
\`\`\`

## 🔐 Seguridad y Privacidad

- Verificación de perfiles mediante selfie en tiempo real
- Chat interno sin compartir información personal
- Sistema de reportes y bloqueo
- Valoraciones públicas para generar confianza
- No almacena datos sensibles o PII

## 🎯 Roadmap

### MVP (Fase 1)
- [x] Sistema de perfiles con verificación
- [x] Feed de eventos
- [x] Sistema de matches
- [x] Chat de crews
- [ ] Integración con Spotify API

### Fase 2
- [ ] Integración con Ticketmaster/Dice
- [ ] Sistema de pagos
- [ ] Geolocalización para encuentros
- [ ] Notificaciones push

### Fase 3
- [ ] Modo Premium
- [ ] Partnerships con festivales
- [ ] Sistema de insignias y gamificación
- [ ] App nativa iOS/Android

## 👥 User Journey

1. **Descubrimiento**: Usuario recibe notificación de concierto de artista favorito
2. **Exploración**: Ve el evento y personas que también van
3. **Match**: Conecta con personas con alta compatibilidad musical
4. **Crew**: Se crea grupo de 3-4 personas
5. **Planificación**: Chat con pregunta rompehielos y coordinación
6. **Encuentro**: Geolocalización para encontrarse el día del evento
7. **Feedback**: Sistema de valoraciones post-concierto

## 📊 Métricas Clave

- Tasa de conversión: Registro → Match → Asistencia
- NPS (Net Promoter Score)
- Valoración media de compañeros
- Número de crews formados por evento
- Retención mensual de usuarios

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📧 Contacto

Para más información sobre BEATLY, contacta a través de:
- Email: info@beatly.app
- Twitter: @beatlyapp
- Instagram: @beatly_app

---

**BEATLY** - Nunca vuelvas a ir solo a un concierto 🎵✨

Made with ❤️ by the BEATLY Team
\`\`\`
