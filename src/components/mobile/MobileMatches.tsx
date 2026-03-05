import { Heart, Music, MapPin, X, Check, Sparkles } from 'lucide-react';

export function MobileMatches() {
  const matches = [
    {
      name: 'Lucía',
      age: 26,
      city: 'Bilbao',
      compatibility: 92,
      event: 'The Cure',
      topArtists: ['The Cure', 'Joy Division', 'New Order'],
      vibe: '🔥 Front Row',
      bio: 'Post-punk lover. Me encanta el directo y la energía de los festivales!'
    },
    {
      name: 'Jon',
      age: 28,
      city: 'Bilbao',
      compatibility: 88,
      event: 'The Cure',
      topArtists: ['The Cure', 'Radiohead', 'The Smiths'],
      vibe: '🍺 Bar Lover',
      bio: 'Fan de la música alternativa. Vamos tranquilos pero disfrutando.'
    },
    {
      name: 'Marta',
      age: 25,
      city: 'San Sebastián',
      compatibility: 95,
      event: 'The Cure',
      topArtists: ['The Cure', 'Siouxsie', 'Bauhaus'],
      vibe: '💃 Mosh Pit',
      bio: 'Darkwave y gótico. Siempre lista para un buen mosh!'
    }
  ];

  const pendingMatches = [
    { name: 'David', event: 'Arctic Monkeys', compatibility: 85 },
    { name: 'Sara', event: 'Primavera Sound', compatibility: 78 },
    { name: 'Pablo', event: 'Mad Cool', compatibility: 90 }
  ];

  return (
    <div className="w-full h-full bg-gradient-to-b from-purple-900 via-purple-800 to-pink-900 overflow-y-auto pb-20">
      {/* Header */}
      <div className="p-4 bg-black/20 backdrop-blur-md sticky top-0 z-10">
        <h1 className="text-2xl text-white mb-1">
          <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Matches
          </span>
        </h1>
        <p className="text-white/70 text-sm">Conecta con personas para ir a conciertos</p>
      </div>

      {/* New Matches */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-lg">Nuevos Matches</h2>
          <div className="flex items-center gap-1 bg-pink-500/20 px-3 py-1 rounded-full">
            <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
            <span className="text-pink-300 text-sm">3</span>
          </div>
        </div>

        <div className="space-y-4">
          {matches.map((match, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20">
              {/* Profile Header */}
              <div className="relative h-32 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full border-4 border-white/20 flex items-center justify-center">
                  <span className="text-white text-3xl">{match.name[0]}</span>
                </div>
                <div className="absolute top-3 right-3 bg-green-500 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-white" />
                  <span className="text-white text-sm font-semibold">{match.compatibility}%</span>
                </div>
              </div>

              {/* Profile Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-white text-xl">{match.name}, {match.age}</h3>
                    <div className="flex items-center gap-1 text-white/70 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{match.city}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-pink-400 text-sm mb-1">
                      <Music className="w-4 h-4" />
                      <span>{match.event}</span>
                    </div>
                  </div>
                </div>

                <p className="text-white/80 text-sm mb-3">{match.bio}</p>

                {/* Vibe Tag */}
                <div className="mb-3">
                  <span className="px-3 py-1 bg-pink-500/30 border border-pink-400 rounded-full text-pink-200 text-xs">
                    {match.vibe}
                  </span>
                </div>

                {/* Top Artists */}
                <div className="mb-4">
                  <p className="text-white/60 text-xs mb-2">Top Artistas</p>
                  <div className="flex flex-wrap gap-2">
                    {match.topArtists.map((artist, i) => (
                      <span key={i} className="px-2 py-1 bg-white/10 rounded-full text-white/90 text-xs">
                        {artist}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-white/10 text-white py-3 rounded-full flex items-center justify-center gap-2 hover:bg-white/20">
                    <X className="w-5 h-5" />
                    Pasar
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-full flex items-center justify-center gap-2">
                    <Check className="w-5 h-5" />
                    Conectar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Matches */}
      <div className="px-4 pb-4">
        <h2 className="text-white text-lg mb-4">Solicitudes Pendientes</h2>
        <div className="space-y-2">
          {pendingMatches.map((match, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">{match.name[0]}</span>
                </div>
                <div>
                  <p className="text-white">{match.name}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-white/60 text-xs">{match.event}</p>
                    <span className="text-green-400 text-xs">{match.compatibility}% match</span>
                  </div>
                </div>
              </div>
              <Heart className="w-5 h-5 text-pink-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
