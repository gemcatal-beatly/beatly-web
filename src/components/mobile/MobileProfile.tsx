import { Star, MapPin, Music, Award, Camera, Settings, Shield, Edit } from 'lucide-react';

export function MobileProfile() {
  const topArtists = ['The Cure', 'Radiohead', 'Arctic Monkeys', 'The Smiths', 'Joy Division'];
  const pastConcerts = [
    { artist: 'Portishead', date: 'Nov 2025', rating: 5, venue: 'Primavera Sound' },
    { artist: 'Massive Attack', date: 'Oct 2025', rating: 5, venue: 'Bilbao BBK Live' },
    { artist: 'Depeche Mode', date: 'Sep 2025', rating: 4, venue: 'WiZink Center' }
  ];

  const concertVibes = [
    { emoji: '🔥', label: 'Front Row', active: true },
    { emoji: '💃', label: 'Mosh Pit', active: true },
    { emoji: '🎤', label: 'Sing Along', active: true },
    { emoji: '🍺', label: 'Bar Lover', active: false },
    { emoji: '🎭', label: 'VIP/Sitting', active: false }
  ];

  return (
    <div className="w-full h-full bg-gradient-to-b from-purple-900 via-purple-800 to-pink-900 overflow-y-auto pb-24">
      {/* Header Banner */}
      <div className="relative">
        <div className="h-32 bg-gradient-to-r from-pink-500 to-purple-600"></div>
        <button className="absolute top-4 right-4 w-10 h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center">
          <Settings className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Profile Picture */}
      <div className="px-4 -mt-16 mb-4">
        <div className="relative inline-block">
          <div className="w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full border-4 border-purple-900 flex items-center justify-center">
            <span className="text-white text-4xl">C</span>
          </div>
          <button className="absolute bottom-0 right-0 w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center border-2 border-purple-900">
            <Camera className="w-5 h-5 text-white" />
          </button>
          <div className="absolute top-0 right-0 bg-green-500 rounded-full p-1">
            <Shield className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="px-4 mb-6">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-white text-2xl">Clara, 24</h1>
          <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-full">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-yellow-400 text-sm">4.9</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-white/70 text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>Bilbao, España</span>
        </div>
        <p className="text-white/80 text-sm mb-3">
          🎸 Amante del post-punk y darkwave. Me encanta estar en primera fila y sentir la energía del directo. 
          Siempre lista para un buen mosh pit! 🖤
        </p>
        <button className="text-pink-400 text-sm flex items-center gap-1">
          <Edit className="w-4 h-4" />
          Editar perfil
        </button>
      </div>

      {/* Concert Vibe Tags */}
      <div className="px-4 mb-6">
        <h3 className="text-white text-sm mb-3 flex items-center justify-between">
          <span>Mi Vibe en Conciertos</span>
          <button className="text-pink-400 text-xs">Editar</button>
        </h3>
        <div className="flex flex-wrap gap-2">
          {concertVibes.map((vibe, idx) => (
            <span 
              key={idx}
              className={`px-3 py-2 rounded-full text-sm ${
                vibe.active
                  ? 'bg-pink-500/30 border border-pink-400 text-pink-200'
                  : 'bg-white/10 border border-white/20 text-white/50'
              }`}
            >
              {vibe.emoji} {vibe.label}
            </span>
          ))}
        </div>
      </div>

      {/* Spotify Top Artists */}
      <div className="px-4 mb-6">
        <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Music className="w-5 h-5 text-green-400" />
            <h3 className="text-white flex-1">Top Artistas (Spotify)</h3>
            <button className="text-green-400 text-xs">Actualizar</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {topArtists.map((artist, idx) => (
              <span key={idx} className="px-3 py-1 bg-white/10 rounded-full text-white/90 text-sm">
                {artist}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-pink-400 text-2xl mb-1">12</div>
            <div className="text-white/70 text-xs">Conciertos</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-purple-400 text-2xl mb-1">47</div>
            <div className="text-white/70 text-xs">Conexiones</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-blue-400 text-2xl mb-1">3</div>
            <div className="text-white/70 text-xs">Crews</div>
          </div>
        </div>
      </div>

      {/* Past Concerts */}
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white">Conciertos Pasados</h3>
          <div className="flex items-center gap-1 bg-purple-500/20 px-2 py-1 rounded-full">
            <Award className="w-4 h-4 text-purple-400" />
            <span className="text-purple-300 text-sm">12 eventos</span>
          </div>
        </div>
        <div className="space-y-2">
          {pastConcerts.map((concert, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-white">{concert.artist}</p>
                <div className="flex">
                  {Array.from({ length: concert.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-white/60 text-sm">{concert.venue}</p>
              <p className="text-white/50 text-xs">{concert.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="px-4 mb-6">
        <h3 className="text-white mb-3">Reseñas de Compañeros (8)</h3>
        <div className="space-y-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-start gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">L</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-white">Lucía</p>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-white/70 text-sm">
                  "¡Increíble energía! Fuimos a ver a Portishead y fue una experiencia inolvidable. Clara conoce todos los temas."
                </p>
                <p className="text-white/50 text-xs mt-1">Noviembre 2025</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-start gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">M</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-white">Marta</p>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-white/70 text-sm">
                  "Súper puntual y con muy buen rollo. Repetimos seguro para el próximo festival!"
                </p>
                <p className="text-white/50 text-xs mt-1">Octubre 2025</p>
              </div>
            </div>
          </div>

          <button className="w-full text-pink-400 text-sm py-2">
            Ver todas las reseñas →
          </button>
        </div>
      </div>
    </div>
  );
}
