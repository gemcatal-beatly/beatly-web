import { motion } from 'motion/react';

export function BeatlyLogo() {
  return (
    <div className="flex flex-col items-center gap-8">
      {/* Logo Icon */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <svg
          width="280"
          height="280"
          viewBox="0 0 280 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ondas de sonido de fondo */}
          <motion.circle
            cx="140"
            cy="140"
            r="120"
            stroke="url(#gradient1)"
            strokeWidth="2"
            fill="none"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <motion.circle
            cx="140"
            cy="140"
            r="100"
            stroke="url(#gradient1)"
            strokeWidth="2"
            fill="none"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{
              duration: 2,
              delay: 0.3,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <motion.circle
            cx="140"
            cy="140"
            r="80"
            stroke="url(#gradient1)"
            strokeWidth="2"
            fill="none"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
            transition={{
              duration: 2,
              delay: 0.6,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />

          {/* Personas conectadas en círculo exterior (8 personas) */}
          <g>
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 360) / 8 - 90; // -90 para empezar arriba
              const radian = (angle * Math.PI) / 180;
              const radius = 110;
              const cx = 140 + radius * Math.cos(radian);
              const cy = 140 + radius * Math.sin(radian);
              
              return (
                <motion.g
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.15 * i, duration: 0.3 }}
                >
                  {/* Diferentes poses según el índice */}
                  {i === 0 && (
                    /* Persona bailando */
                    <>
                      <circle cx={cx} cy={cy - 10} r="5" fill="url(#gradient2)" />
                      <ellipse cx={cx + 1} cy={cy + 2} rx="5" ry="9" fill="url(#gradient2)" transform={`rotate(15 ${cx} ${cy})`} />
                      <path d={`M ${cx - 4} ${cy - 3} L ${cx - 10} ${cy - 10}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx + 5} ${cy} L ${cx + 11} ${cy + 6}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx} ${cy + 11} L ${cx - 6} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx + 2} ${cy + 11} L ${cx + 8} ${cy + 15}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                    </>
                  )}
                  {i === 1 && (
                    /* Persona leyendo - LIBRO MÁS GRANDE */
                    <>
                      <circle cx={cx} cy={cy - 10} r="5" fill="url(#gradient2)" />
                      <ellipse cx={cx} cy={cy + 2} rx="5" ry="8" fill="url(#gradient2)" />
                      {/* Libro grande y visible */}
                      <rect x={cx - 7} y={cy + 5} width="14" height="10" rx="1" fill="url(#gradient4)" stroke="white" strokeWidth="1" />
                      <line x1={cx} y1={cy + 5} x2={cx} y2={cy + 15} stroke="white" strokeWidth="1.5" />
                      <line x1={cx - 5} y1={cy + 8} x2={cx - 2} y2={cy + 8} stroke="white" strokeWidth="0.8" opacity="0.7" />
                      <line x1={cx - 5} y1={cy + 10} x2={cx - 1} y2={cy + 10} stroke="white" strokeWidth="0.8" opacity="0.7" />
                      <line x1={cx + 2} y1={cy + 8} x2={cx + 5} y2={cy + 8} stroke="white" strokeWidth="0.8" opacity="0.7" />
                      <line x1={cx + 1} y1={cy + 10} x2={cx + 5} y2={cy + 10} stroke="white" strokeWidth="0.8" opacity="0.7" />
                      {/* Brazos sosteniendo el libro */}
                      <path d={`M ${cx - 4} ${cy} L ${cx - 7} ${cy + 5}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx + 4} ${cy} L ${cx + 7} ${cy + 5}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      {/* Piernas */}
                      <path d={`M ${cx} ${cy + 10} L ${cx - 4} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx} ${cy + 10} L ${cx + 4} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                    </>
                  )}
                  {i === 2 && (
                    /* Persona estudiando/laptop */
                    <>
                      <circle cx={cx} cy={cy - 10} r="5" fill="url(#gradient2)" />
                      <ellipse cx={cx} cy={cy + 2} rx="5" ry="8" fill="url(#gradient2)" />
                      {/* Laptop más grande */}
                      <rect x={cx - 6} y={cy + 6} width="12" height="8" rx="1" fill="url(#gradient5)" stroke="white" strokeWidth="1" />
                      <rect x={cx - 5} y={cy + 7} width="10" height="6" fill="rgba(100,200,255,0.5)" />
                      {/* Brazos sobre laptop */}
                      <path d={`M ${cx - 4} ${cy - 1} L ${cx - 7} ${cy + 6}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx + 4} ${cy - 1} L ${cx + 7} ${cy + 6}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      {/* Piernas */}
                      <path d={`M ${cx} ${cy + 10} L ${cx - 4} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx} ${cy + 10} L ${cx + 4} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                    </>
                  )}
                  {i === 3 && (
                    /* Persona haciendo deporte (corriendo) */
                    <>
                      <circle cx={cx} cy={cy - 12} r="5" fill="url(#gradient2)" />
                      <ellipse cx={cx + 3} cy={cy - 1} rx="5" ry="9" fill="url(#gradient2)" transform={`rotate(25 ${cx} ${cy})`} />
                      <path d={`M ${cx} ${cy - 6} L ${cx + 9} ${cy - 9}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx + 3} ${cy - 4} L ${cx - 6} ${cy + 1}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx + 3} ${cy + 8} L ${cx - 3} ${cy + 16}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx + 3} ${cy + 8} L ${cx + 10} ${cy + 14}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                    </>
                  )}
                  {i === 4 && (
                    /* Persona pintando - LIENZO Y PINCEL MÁS GRANDES */
                    <>
                      <circle cx={cx} cy={cy - 10} r="5" fill="url(#gradient2)" />
                      <ellipse cx={cx} cy={cy + 2} rx="5" ry="8" fill="url(#gradient2)" />
                      {/* Lienzo/canvas grande a la izquierda */}
                      <rect x={cx - 12} y={cy - 4} width="10" height="12" rx="1" fill="white" stroke="url(#gradient2)" strokeWidth="2" />
                      {/* Manchas de pintura en el lienzo */}
                      <circle cx={cx - 9} cy={cy} r="2" fill="#f472b6" opacity="0.6" />
                      <circle cx={cx - 6} cy={cy + 2} r="1.5" fill="#60a5fa" opacity="0.6" />
                      <circle cx={cx - 8} cy={cy + 4} r="1.8" fill="#fbbf24" opacity="0.6" />
                      {/* Brazo izquierdo hacia el lienzo */}
                      <path d={`M ${cx - 4} ${cy} L ${cx - 10} ${cy - 2}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      {/* Brazo derecho con pincel grande */}
                      <path d={`M ${cx + 2} ${cy} L ${cx + 9} ${cy + 4}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      {/* Pincel más grande y visible */}
                      <rect x={cx + 8} y={cy + 2} width="2" height="6" fill="#8B4513" rx="0.5" />
                      <path d={`M ${cx + 7} ${cy + 2} L ${cx + 9} ${cy - 1} L ${cx + 11} ${cy + 2}`} fill="#fbbf24" />
                      {/* Piernas */}
                      <path d={`M ${cx} ${cy + 10} L ${cx - 4} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx} ${cy + 10} L ${cx + 4} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                    </>
                  )}
                  {i === 5 && (
                    /* Persona con auriculares (música) */
                    <>
                      <circle cx={cx} cy={cy} r="7" fill="url(#gradient2)" />
                      <rect x={cx - 13} y={cy - 4} width="5" height="8" rx="2.5" fill="url(#gradient4)" />
                      <rect x={cx + 8} y={cy - 4} width="5" height="8" rx="2.5" fill="url(#gradient4)" />
                      <path d={`M ${cx - 10} ${cy - 7} Q ${cx} ${cy - 14} ${cx + 10} ${cy - 7}`} stroke="url(#gradient4)" strokeWidth="3" fill="none" strokeLinecap="round" />
                      <circle cx={cx - 2} cy={cy} r="1.5" fill="white" opacity="0.8" />
                      <circle cx={cx + 2} cy={cy} r="1.5" fill="white" opacity="0.8" />
                      <path d={`M ${cx - 2} ${cy + 4} Q ${cx} ${cy + 6} ${cx + 2} ${cy + 4}`} stroke="white" strokeWidth="1.5" fill="none" opacity="0.8" />
                      {/* Notas musicales flotantes */}
                      <text x={cx - 15} y={cy - 10} fontSize="8" fill="url(#gradient4)">♪</text>
                      <text x={cx + 12} y={cy - 8} fontSize="6" fill="url(#gradient4)">♫</text>
                    </>
                  )}
                  {i === 6 && (
                    /* Persona fotografiando - CÁMARA MÁS GRANDE */
                    <>
                      <circle cx={cx} cy={cy - 10} r="5" fill="url(#gradient2)" />
                      <ellipse cx={cx} cy={cy + 2} rx="5" ry="8" fill="url(#gradient2)" />
                      {/* Cámara grande frente a la cara */}
                      <rect x={cx - 8} y={cy - 6} width="12" height="9" rx="2" fill="url(#gradient5)" stroke="white" strokeWidth="1.5" />
                      {/* Lente de la cámara grande */}
                      <circle cx={cx - 2} cy={cy - 1.5} r="3.5" fill="rgba(255,255,255,0.3)" stroke="white" strokeWidth="1" />
                      <circle cx={cx - 2} cy={cy - 1.5} r="2" fill="rgba(100,150,255,0.4)" />
                      {/* Flash de la cámara */}
                      <rect x={cx + 4} y={cy - 7} width="3" height="2" fill="#fbbf24" rx="0.5" />
                      {/* Visor */}
                      <rect x={cx - 1} y={cy - 8} width="2" height="1.5" fill="rgba(0,0,0,0.3)" rx="0.3" />
                      {/* Brazos sosteniendo cámara */}
                      <path d={`M ${cx - 2} ${cy - 6} L ${cx - 8} ${cy - 4}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx + 3} ${cy - 3} L ${cx + 8} ${cy}}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      {/* Piernas */}
                      <path d={`M ${cx} ${cy + 10} L ${cx - 4} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                      <path d={`M ${cx} ${cy + 10} L ${cx + 4} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" />
                    </>
                  )}
                  {i === 7 && (
                    /* Persona meditando/yoga */
                    <>
                      <circle cx={cx} cy={cy - 8} r="5" fill="url(#gradient2)" />
                      <ellipse cx={cx} cy={cy + 4} rx="6" ry="8" fill="url(#gradient2)" />
                      {/* Brazos en posición de meditación (más abiertos) */}
                      <path d={`M ${cx - 5} ${cy + 2} L ${cx - 10} ${cy} L ${cx - 8} ${cy + 6}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      <path d={`M ${cx + 5} ${cy + 2} L ${cx + 10} ${cy} L ${cx + 8} ${cy + 6}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      {/* Manos en mudra */}
                      <circle cx={cx - 8} cy={cy + 6} r="1.5" fill="white" opacity="0.6" />
                      <circle cx={cx + 8} cy={cy + 6} r="1.5" fill="white" opacity="0.6" />
                      {/* Piernas cruzadas (loto) */}
                      <path d={`M ${cx - 4} ${cy + 12} L ${cx - 10} ${cy + 14} L ${cx - 6} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      <path d={`M ${cx + 4} ${cy + 12} L ${cx + 10} ${cy + 14} L ${cx + 6} ${cy + 18}`} stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      {/* Símbolo de paz/energía encima */}
                      <circle cx={cx} cy={cy - 18} r="2" fill="none" stroke="url(#gradient4)" strokeWidth="1" opacity="0.6" />
                    </>
                  )}
                </motion.g>
              );
            })}
          </g>

          {/* Líneas de conexión entre personas */}
          <g stroke="url(#gradient3)" strokeWidth="1.5" opacity="0.4">
            {Array.from({ length: 8 }).map((_, i) => {
              const angle1 = (i * 360) / 8 - 90;
              const angle2 = ((i + 1) * 360) / 8 - 90;
              const radian1 = (angle1 * Math.PI) / 180;
              const radian2 = (angle2 * Math.PI) / 180;
              const radius = 110;
              const x1 = 140 + radius * Math.cos(radian1);
              const y1 = 140 + radius * Math.sin(radian1);
              const x2 = 140 + radius * Math.cos(radian2);
              const y2 = 140 + radius * Math.sin(radian2);
              
              return (
                <motion.line
                  key={i}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1 + i * 0.1, duration: 0.3 }}
                />
              );
            })}
            
            {/* Conexiones cruzadas (algunas personas conectadas entre sí) */}
            {[0, 2, 4, 6].map((i, idx) => {
              const angle1 = (i * 360) / 8 - 90;
              const angle2 = ((i + 4) * 360) / 8 - 90;
              const radian1 = (angle1 * Math.PI) / 180;
              const radian2 = (angle2 * Math.PI) / 180;
              const radius = 110;
              const x1 = 140 + radius * Math.cos(radian1);
              const y1 = 140 + radius * Math.sin(radian1);
              const x2 = 140 + radius * Math.cos(radian2);
              const y2 = 140 + radius * Math.sin(radian2);
              
              return (
                <motion.line
                  key={`cross-${i}`}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  strokeWidth="1"
                  opacity="0.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.8 + idx * 0.1, duration: 0.4 }}
                />
              );
            })}
          </g>

          {/* Círculo central decorativo */}
          <motion.circle
            cx="140"
            cy="140"
            r="45"
            fill="url(#gradient5)"
            opacity="0.2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
          />

          {/* Nota musical central más grande */}
          <motion.g
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 2.2, duration: 0.5, type: "spring" }}
          >
            <path
              d="M140 115 L140 155 C140 160 135 164 130 164 C125 164 120 160 120 155 C120 150 125 146 130 146 C132.5 146 135 147 137 148.5 L137 115 L158 110 L158 145 C158 150 153 154 148 154 C143 154 138 150 138 145 L140 115Z"
              fill="url(#gradient4)"
            />
          </motion.g>

          {/* Gradientes */}
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
            <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
            <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
            <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Logo Text */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-7xl tracking-wider text-white" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            BEATLY
          </span>
        </h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2.3, duration: 0.7 }}
          className="h-1 w-full bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 mt-2 rounded-full"
        />
      </motion.div>
    </div>
  );
}