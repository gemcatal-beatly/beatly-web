import { Download } from 'lucide-react';
import { useState } from 'react';

export function LogoDownload() {
  const [downloading, setDownloading] = useState(false);

  const downloadSVG = () => {
    const svg = createStaticLogoSVG();
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'beatly-logo.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadPNG = async (scale: number, size: string) => {
    setDownloading(true);
    try {
      const svg = createStaticLogoSVG();
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      canvas.width = 800 * scale;
      canvas.height = 400 * scale;
      
      const img = new Image();
      const svgBlob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(svgBlob);
      
      img.onload = () => {
        if (ctx) {
          ctx.fillStyle = 'transparent';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
        
        canvas.toBlob((blob) => {
          if (blob) {
            const pngUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = pngUrl;
            link.download = `beatly-logo-${size}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(pngUrl);
          }
          setDownloading(false);
        });
        
        URL.revokeObjectURL(url);
      };
      
      img.src = url;
    } catch (error) {
      console.error('Error downloading PNG:', error);
      setDownloading(false);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-2xl mx-auto border border-white/20">
      <h3 className="text-xl text-white mb-4">Descargar Logo</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* SVG Download */}
        <button
          onClick={downloadSVG}
          disabled={downloading}
          className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
        >
          <Download className="w-5 h-5" />
          <span>Descargar SVG</span>
        </button>

        {/* PNG Downloads */}
        <button
          onClick={() => downloadPNG(1, 'small')}
          disabled={downloading}
          className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
        >
          <Download className="w-5 h-5" />
          <span>PNG Pequeño (800px)</span>
        </button>

        <button
          onClick={() => downloadPNG(2, 'medium')}
          disabled={downloading}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
        >
          <Download className="w-5 h-5" />
          <span>PNG Mediano (1600px)</span>
        </button>

        <button
          onClick={() => downloadPNG(4, 'large')}
          disabled={downloading}
          className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
        >
          <Download className="w-5 h-5" />
          <span>PNG Grande (3200px)</span>
        </button>
      </div>

      {downloading && (
        <p className="text-white/70 text-sm mt-4 text-center">
          Generando imagen...
        </p>
      )}
    </div>
  );
}

function createStaticLogoSVG(): string {
  // Calcular las 8 posiciones de personas en círculo
  const people = Array.from({ length: 8 }).map((_, i) => {
    const angle = (i * 360) / 8 - 90;
    const radian = (angle * Math.PI) / 180;
    const radius = 110;
    const cx = 140 + radius * Math.cos(radian);
    const cy = 140 + radius * Math.sin(radian);
    return { cx, cy };
  });

  const peopleIcons = people.map((p, i) => {
    const figures = [
      // Figura 0: Bailando
      `<g>
        <circle cx="${p.cx}" cy="${p.cy - 10}" r="5" fill="url(#gradient2)"/>
        <ellipse cx="${p.cx + 1}" cy="${p.cy + 2}" rx="5" ry="9" fill="url(#gradient2)" transform="rotate(15 ${p.cx} ${p.cy})"/>
        <path d="M ${p.cx - 4} ${p.cy - 3} L ${p.cx - 10} ${p.cy - 10}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx + 5} ${p.cy} L ${p.cx + 11} ${p.cy + 6}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx} ${p.cy + 11} L ${p.cx - 6} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx + 2} ${p.cy + 11} L ${p.cx + 8} ${p.cy + 15}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
      </g>`,
      
      // Figura 1: Leyendo - LIBRO MÁS GRANDE
      `<g>
        <circle cx="${p.cx}" cy="${p.cy - 10}" r="5" fill="url(#gradient2)"/>
        <ellipse cx="${p.cx}" cy="${p.cy + 2}" rx="5" ry="8" fill="url(#gradient2)"/>
        <!-- Libro grande y visible -->
        <rect x="${p.cx - 7}" y="${p.cy + 5}" width="14" height="10" rx="1" fill="url(#gradient4)" stroke="white" stroke-width="1"/>
        <line x1="${p.cx}" y1="${p.cy + 5}" x2="${p.cx}" y2="${p.cy + 15}" stroke="white" stroke-width="1.5"/>
        <line x1="${p.cx - 5}" y1="${p.cy + 8}" x2="${p.cx - 2}" y2="${p.cy + 8}" stroke="white" stroke-width="0.8" opacity="0.7"/>
        <line x1="${p.cx - 5}" y1="${p.cy + 10}" x2="${p.cx - 1}" y2="${p.cy + 10}" stroke="white" stroke-width="0.8" opacity="0.7"/>
        <line x1="${p.cx + 2}" y1="${p.cy + 8}" x2="${p.cx + 5}" y2="${p.cy + 8}" stroke="white" stroke-width="0.8" opacity="0.7"/>
        <line x1="${p.cx + 1}" y1="${p.cy + 10}" x2="${p.cx + 5}" y2="${p.cy + 10}" stroke="white" stroke-width="0.8" opacity="0.7"/>
        <!-- Brazos sosteniendo el libro -->
        <path d="M ${p.cx - 4} ${p.cy} L ${p.cx - 7} ${p.cy + 5}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx + 4} ${p.cy} L ${p.cx + 7} ${p.cy + 5}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <!-- Piernas -->
        <path d="M ${p.cx} ${p.cy + 10} L ${p.cx - 4} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx} ${p.cy + 10} L ${p.cx + 4} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
      </g>`,
      
      // Figura 2: Estudiando/Laptop
      `<g>
        <circle cx="${p.cx}" cy="${p.cy - 10}" r="5" fill="url(#gradient2)"/>
        <ellipse cx="${p.cx}" cy="${p.cy + 2}" rx="5" ry="8" fill="url(#gradient2)"/>
        <!-- Laptop más grande -->
        <rect x="${p.cx - 6}" y="${p.cy + 6}" width="12" height="8" rx="1" fill="url(#gradient5)" stroke="white" stroke-width="1"/>
        <rect x="${p.cx - 5}" y="${p.cy + 7}" width="10" height="6" fill="rgba(100,200,255,0.5)"/>
        <!-- Brazos sobre laptop -->
        <path d="M ${p.cx - 4} ${p.cy - 1} L ${p.cx - 7} ${p.cy + 6}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx + 4} ${p.cy - 1} L ${p.cx + 7} ${p.cy + 6}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <!-- Piernas -->
        <path d="M ${p.cx} ${p.cy + 10} L ${p.cx - 4} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx} ${p.cy + 10} L ${p.cx + 4} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
      </g>`,
      
      // Figura 3: Deporte/Corriendo
      `<g>
        <circle cx="${p.cx}" cy="${p.cy - 12}" r="5" fill="url(#gradient2)"/>
        <ellipse cx="${p.cx + 3}" cy="${p.cy - 1}" rx="5" ry="9" fill="url(#gradient2)" transform="rotate(25 ${p.cx} ${p.cy})"/>
        <path d="M ${p.cx} ${p.cy - 6} L ${p.cx + 9} ${p.cy - 9}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx + 3} ${p.cy - 4} L ${p.cx - 6} ${p.cy + 1}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx + 3} ${p.cy + 8} L ${p.cx - 3} ${p.cy + 16}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx + 3} ${p.cy + 8} L ${p.cx + 10} ${p.cy + 14}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
      </g>`,
      
      // Figura 4: Pintando - LIENZO Y PINCEL MÁS GRANDES
      `<g>
        <circle cx="${p.cx}" cy="${p.cy - 10}" r="5" fill="url(#gradient2)"/>
        <ellipse cx="${p.cx}" cy="${p.cy + 2}" rx="5" ry="8" fill="url(#gradient2)"/>
        <!-- Lienzo/canvas grande a la izquierda -->
        <rect x="${p.cx - 12}" y="${p.cy - 4}" width="10" height="12" rx="1" fill="white" stroke="url(#gradient2)" stroke-width="2"/>
        <!-- Manchas de pintura en el lienzo -->
        <circle cx="${p.cx - 9}" cy="${p.cy}" r="2" fill="#f472b6" opacity="0.6"/>
        <circle cx="${p.cx - 6}" cy="${p.cy + 2}" r="1.5" fill="#60a5fa" opacity="0.6"/>
        <circle cx="${p.cx - 8}" cy="${p.cy + 4}" r="1.8" fill="#fbbf24" opacity="0.6"/>
        <!-- Brazo izquierdo hacia el lienzo -->
        <path d="M ${p.cx - 4} ${p.cy} L ${p.cx - 10} ${p.cy - 2}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <!-- Brazo derecho con pincel grande -->
        <path d="M ${p.cx + 2} ${p.cy} L ${p.cx + 9} ${p.cy + 4}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <!-- Pincel más grande y visible -->
        <rect x="${p.cx + 8}" y="${p.cy + 2}" width="2" height="6" fill="#8B4513" rx="0.5"/>
        <path d="M ${p.cx + 7} ${p.cy + 2} L ${p.cx + 9} ${p.cy - 1} L ${p.cx + 11} ${p.cy + 2}" fill="#fbbf24"/>
        <!-- Piernas -->
        <path d="M ${p.cx} ${p.cy + 10} L ${p.cx - 4} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx} ${p.cy + 10} L ${p.cx + 4} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
      </g>`,
      
      // Figura 5: Con auriculares (música)
      `<g>
        <circle cx="${p.cx}" cy="${p.cy}" r="7" fill="url(#gradient2)"/>
        <rect x="${p.cx - 13}" y="${p.cy - 4}" width="5" height="8" rx="2.5" fill="url(#gradient4)"/>
        <rect x="${p.cx + 8}" y="${p.cy - 4}" width="5" height="8" rx="2.5" fill="url(#gradient4)"/>
        <path d="M ${p.cx - 10} ${p.cy - 7} Q ${p.cx} ${p.cy - 14} ${p.cx + 10} ${p.cy - 7}" stroke="url(#gradient4)" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="${p.cx - 2}" cy="${p.cy}" r="1.5" fill="white" opacity="0.8"/>
        <circle cx="${p.cx + 2}" cy="${p.cy}" r="1.5" fill="white" opacity="0.8"/>
        <path d="M ${p.cx - 2} ${p.cy + 4} Q ${p.cx} ${p.cy + 6} ${p.cx + 2} ${p.cy + 4}" stroke="white" stroke-width="1.5" fill="none" opacity="0.8"/>
        <!-- Notas musicales -->
        <text x="${p.cx - 15}" y="${p.cy - 10}" font-size="8" fill="url(#gradient4)">♪</text>
        <text x="${p.cx + 12}" y="${p.cy - 8}" font-size="6" fill="url(#gradient4)">♫</text>
      </g>`,
      
      // Figura 6: Fotografiando - CÁMARA MÁS GRANDE
      `<g>
        <circle cx="${p.cx}" cy="${p.cy - 10}" r="5" fill="url(#gradient2)"/>
        <ellipse cx="${p.cx}" cy="${p.cy + 2}" rx="5" ry="8" fill="url(#gradient2)"/>
        <!-- Cámara grande frente a la cara -->
        <rect x="${p.cx - 8}" y="${p.cy - 6}" width="12" height="9" rx="2" fill="url(#gradient5)" stroke="white" stroke-width="1.5"/>
        <!-- Lente de la cámara grande -->
        <circle cx="${p.cx - 2}" cy="${p.cy - 1.5}" r="3.5" fill="rgba(255,255,255,0.3)" stroke="white" stroke-width="1"/>
        <circle cx="${p.cx - 2}" cy="${p.cy - 1.5}" r="2" fill="rgba(100,150,255,0.4)"/>
        <!-- Flash de la cámara -->
        <rect x="${p.cx + 4}" y="${p.cy - 7}" width="3" height="2" fill="#fbbf24" rx="0.5"/>
        <!-- Visor -->
        <rect x="${p.cx - 1}" y="${p.cy - 8}" width="2" height="1.5" fill="rgba(0,0,0,0.3)" rx="0.3"/>
        <!-- Brazos sosteniendo cámara -->
        <path d="M ${p.cx - 2} ${p.cy - 6} L ${p.cx - 8} ${p.cy - 4}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx + 3} ${p.cy - 3} L ${p.cx + 8} ${p.cy}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <!-- Piernas -->
        <path d="M ${p.cx} ${p.cy + 10} L ${p.cx - 4} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${p.cx} ${p.cy + 10} L ${p.cx + 4} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round"/>
      </g>`,
      
      // Figura 7: Meditando/Yoga
      `<g>
        <circle cx="${p.cx}" cy="${p.cy - 8}" r="5" fill="url(#gradient2)"/>
        <ellipse cx="${p.cx}" cy="${p.cy + 4}" rx="6" ry="8" fill="url(#gradient2)"/>
        <!-- Brazos en posición de meditación -->
        <path d="M ${p.cx - 5} ${p.cy + 2} L ${p.cx - 10} ${p.cy} L ${p.cx - 8} ${p.cy + 6}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M ${p.cx + 5} ${p.cy + 2} L ${p.cx + 10} ${p.cy} L ${p.cx + 8} ${p.cy + 6}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <!-- Manos en mudra -->
        <circle cx="${p.cx - 8}" cy="${p.cy + 6}" r="1.5" fill="white" opacity="0.6"/>
        <circle cx="${p.cx + 8}" cy="${p.cy + 6}" r="1.5" fill="white" opacity="0.6"/>
        <!-- Piernas cruzadas (loto) -->
        <path d="M ${p.cx - 4} ${p.cy + 12} L ${p.cx - 10} ${p.cy + 14} L ${p.cx - 6} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M ${p.cx + 4} ${p.cy + 12} L ${p.cx + 10} ${p.cy + 14} L ${p.cx + 6} ${p.cy + 18}" stroke="url(#gradient2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <!-- Símbolo de paz/energía -->
        <circle cx="${p.cx}" cy="${p.cy - 18}" r="2" fill="none" stroke="url(#gradient4)" stroke-width="1" opacity="0.6"/>
      </g>`
    ];
    
    return `
    <!-- Persona ${i + 1}: ${['Bailando', 'Leyendo', 'Estudiando', 'Deporte', 'Pintando', 'Música', 'Fotografiando', 'Meditando'][i]} -->
    ${figures[i]}`;
  }).join('');

  const connections = people.map((p, i) => {
    const next = people[(i + 1) % 8];
    return `<line x1="${p.cx}" y1="${p.cy}" x2="${next.cx}" y2="${next.cy}"/>`;
  }).join('\n      ');

  const crossConnections = [0, 2, 4, 6].map((i) => {
    const p1 = people[i];
    const p2 = people[(i + 4) % 8];
    return `<line x1="${p1.cx}" y1="${p1.cy}" x2="${p2.cx}" y2="${p2.cy}" stroke-width="1" opacity="0.2"/>`;
  }).join('\n      ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="400" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Icon Section -->
  <g transform="translate(140, 60)">
    <!-- Ondas de sonido de fondo -->
    <circle cx="140" cy="140" r="120" stroke="url(#gradient1)" stroke-width="2" fill="none" opacity="0.3"/>
    <circle cx="140" cy="140" r="100" stroke="url(#gradient1)" stroke-width="2" fill="none" opacity="0.4"/>
    <circle cx="140" cy="140" r="80" stroke="url(#gradient1)" stroke-width="2" fill="none" opacity="0.5"/>

    <!-- Personas conectadas -->
    ${peopleIcons}

    <!-- Líneas de conexión entre personas consecutivas -->
    <g stroke="url(#gradient3)" stroke-width="1.5" opacity="0.4">
      ${connections}
      
      <!-- Conexiones cruzadas -->
      ${crossConnections}
    </g>

    <!-- Círculo central -->
    <circle cx="140" cy="140" r="45" fill="url(#gradient5)" opacity="0.2"/>

    <!-- Nota musical central -->
    <path
      d="M140 115 L140 155 C140 160 135 164 130 164 C125 164 120 160 120 155 C120 150 125 146 130 146 C132.5 146 135 147 137 148.5 L137 115 L158 110 L158 145 C158 150 153 154 148 154 C143 154 138 150 138 145 L140 115Z"
      fill="url(#gradient4)"
    />
  </g>

  <!-- Text Section -->
  <g transform="translate(400, 200)">
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="80" font-weight="700" letter-spacing="8" fill="url(#gradient6)">BEATLY</text>
    <rect x="0" y="10" width="380" height="4" fill="url(#gradient6)" rx="2"/>
  </g>

  <!-- Gradientes -->
  <defs>
    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#a78bfa" />
      <stop offset="100%" stop-color="#60a5fa" />
    </linearGradient>
    <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f472b6" />
      <stop offset="100%" stop-color="#a78bfa" />
    </linearGradient>
    <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60a5fa" />
      <stop offset="100%" stop-color="#f472b6" />
    </linearGradient>
    <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24" />
      <stop offset="100%" stop-color="#f472b6" />
    </linearGradient>
    <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#a78bfa" />
      <stop offset="100%" stop-color="#60a5fa" />
    </linearGradient>
    <linearGradient id="gradient6" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f472b6" />
      <stop offset="50%" stop-color="#a78bfa" />
      <stop offset="100%" stop-color="#60a5fa" />
    </linearGradient>
  </defs>
</svg>`;
}