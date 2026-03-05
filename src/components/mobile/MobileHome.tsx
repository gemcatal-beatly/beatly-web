import { Search, MapPin, Ticket, Heart, Users, Music, Sparkles } from 'lucide-react';

export function MobileHome() {
  const events = [
    {
      artist: 'The Cure',
      date: '15 Mayo 2026',
      venue: 'Bilbao Arena',
      price: '65€',
      genre: 'Post-Punk',
      attendees: ['María', 'Jon', 'Lucía'],
      totalGoing: 47,
      compatibility: 92
    },
    {
      artist: 'Rosalía',
      date: '22 Mayo 2026',
      venue: 'WiZink Center Madrid',
      price: '55€',
      genre: 'Urban/Flamenco',
      attendees: ['Ana', 'Carlos', 'Laura'],
      totalGoing: 89,
      compatibility: 78
    },
    {
      artist: 'Arctic Monkeys',
      date: '3 Junio 2026',
      venue: 'Primavera Sound',
      price: '120€',
      genre: 'Indie Rock',
      attendees: ['David', 'Sara', 'Pablo'],
      totalGoing: 156,
      compatibility: 95
    }
  ];

  return (
    <div className="w-full h-full bg-gradient-to-b from-purple-900 via-purple-800 to-pink-900 overflow-y-auto pb-20">
      {/* Header */}
      <div className="p-4 bg-black/20 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl text-white">
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              BEATLY
            </span>
          </h1>
          <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm">CL</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-white/60" />
          <input
            type="text"
            placeholder="¿A qué concierto quieres ir?"
            className="w-full bg-white/10 border border-white/20 rounded-full py-3 pl-12 pr-4 text-white placeholder-white/60"
          />
        </div>

        {/* Location Filter */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-pink-500 rounded-full text-white text-sm whitespace-nowrap flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            Bilbao
          </button>
          <button className="px-4 py-2 bg-white/10 rounded-full text-white text-sm whitespace-nowrap">
            Madrid
          </button>
          <button className="px-4 py-2 bg-white/10 rounded-full text-white text-sm whitespace-nowrap">
            Barcelona
          </button>
          <button className="px-4 py-2 bg-white/10 rounded-full text-white text-sm whitespace-nowrap">
            Dublín
          </button>
        </div>
      </div>

      {/* Spotify Connection Banner */}
      <div className="mx-4 mt-4 p-4 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center gap-3">
        <Music className="w-8 h-8 text-white" />
        <div className="flex-1">
          <p className="text-white text-sm">Conecta tu Spotify</p>
          <p className="text-white/80 text-xs">Descubre gente con tus mismos gustos</p>
        </div>
        <button className="px-4 py-2 bg-white text-green-600 rounded-full text-sm">
          Conectar
        </button>
      </div>

      {/* Events Feed */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-white text-lg">Próximos Eventos</h2>
          <button className="text-pink-400 text-xs flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            Por compatibilidad
          </button>
        </div>

        {events.map((event, idx) => (
          <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20">
            {/* Event Image */}
            <div className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <div className="text-white text-center">
                <Music className="w-16 h-16 mx-auto mb-2 opacity-50" />
                <p className="text-xs opacity-60">{event.genre}</p>
              </div>
              <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                <p className="text-white text-sm">{event.price}</p>
              </div>
              <div className="absolute top-3 left-3 bg-green-500 backdrop-blur-sm px-3 py-1 rounded-full">
                <p className="text-white text-xs font-semibold">{event.compatibility}% match</p>
              </div>
            </div>

            {/* Event Info */}
            <div className="p-4">
              <h3 className="text-white text-xl mb-1">{event.artist}</h3>
              <p className="text-pink-400 text-xs mb-1">{event.genre}</p>
              <p className="text-white/70 text-sm mb-1">{event.date}</p>
              <p className="text-white/60 text-sm mb-3">{event.venue}</p>

              {/* Attendees */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex -space-x-2">
                  {event.attendees.map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 border-2 border-purple-900 flex items-center justify-center">
                      <span className="text-white text-xs">{String.fromCharCode(65 + i)}</span>
                    </div>
                  ))}
                </div>
                <p className="text-white/80 text-sm">{event.attendees[0]}, {event.attendees[1]} y {event.totalGoing} más van</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-full flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5" />
                  Yo Voy
                </button>
                <button className="flex-1 bg-white/10 text-white py-3 rounded-full flex items-center justify-center gap-2">
                  <Users className="w-5 h-5" />
                  Ver Crew
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full shadow-lg flex items-center justify-center">
        <Ticket className="w-8 h-8 text-white" />
      </button>
    </div>
  );
}
