import { Search, MapPin, Ticket, Heart, Users, Music, Bell, Settings, Filter, TrendingUp, MessageCircle } from 'lucide-react';

export function DesktopHome() {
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
    },
    {
      artist: 'Bad Bunny',
      date: '10 Junio 2026',
      venue: 'Estadio Santiago Bernabéu',
      price: '85€',
      genre: 'Reggaeton',
      attendees: ['Sofia', 'Miguel', 'Carmen'],
      totalGoing: 234,
      compatibility: 65
    },
    {
      artist: 'Taylor Swift',
      date: '15 Junio 2026',
      venue: 'Estadi Olímpic Barcelona',
      price: '95€',
      genre: 'Pop',
      attendees: ['Emma', 'Alex', 'Martina'],
      totalGoing: 412,
      compatibility: 71
    },
    {
      artist: 'Metallica',
      date: '20 Junio 2026',
      venue: 'San Mamés Bilbao',
      price: '75€',
      genre: 'Metal',
      attendees: ['Iñaki', 'Aitor', 'Mikel'],
      totalGoing: 189,
      compatibility: 68
    }
  ];

  const upcomingCrews = [
    { name: 'The Cure Bilbao Crew', members: 4, event: 'The Cure', date: '15 Mayo', unread: 3 },
    { name: 'Madrid Festival Gang', members: 6, event: 'Primavera Sound', date: '3 Junio', unread: 0 },
    { name: 'Indie Lovers BCN', members: 3, event: 'Sónar', date: '20 Junio', unread: 1 }
  ];

  const trendingEvents = [
    { name: 'Mad Cool Festival', interested: 589, color: 'from-yellow-400 to-orange-500' },
    { name: 'Sónar Barcelona', interested: 423, color: 'from-green-400 to-cyan-500' },
    { name: 'FIB Benicàssim', interested: 312, color: 'from-purple-400 to-pink-500' },
    { name: 'Bilbao BBK Live', interested: 267, color: 'from-blue-400 to-indigo-500' }
  ];

  const recentMatches = [
    { name: 'Lucía', event: 'The Cure', city: 'Bilbao' },
    { name: 'Marta', event: 'The Cure', city: 'Bilbao' },
    { name: 'Jon', event: 'The Cure', city: 'Bilbao' },
    { name: 'David', event: 'Arctic Monkeys', city: 'Barcelona' }
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900">
      {/* Top Navigation */}
      <nav className="bg-black/30 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl text-white">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                BEATLY
              </span>
            </h1>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-white/70 hover:text-white transition-colors">
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
              </button>
              <button className="relative p-2 text-white/70 hover:text-white transition-colors">
                <MessageCircle className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs">
                  3
                </span>
              </button>
              <button className="p-2 text-white/70 hover:text-white transition-colors">
                <Settings className="w-6 h-6" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center cursor-pointer">
                <span className="text-white text-sm">CL</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="col-span-3 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <h3 className="text-white mb-4 text-lg">Acciones Rápidas</h3>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg">
                  <Ticket className="w-5 h-5" />
                  Buscar Compañía
                </button>
                <button className="w-full bg-white/10 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                  <Users className="w-5 h-5" />
                  Crear Crew
                </button>
              </div>
            </div>

            {/* Spotify Connection */}
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-4 shadow-lg">
              <Music className="w-10 h-10 text-white mb-3" />
              <h3 className="text-white mb-2 text-lg">Conecta Spotify</h3>
              <p className="text-white/80 text-sm mb-4">
                Descubre personas con tus mismos gustos musicales y aumenta tus matches
              </p>
              <button className="w-full bg-white text-green-600 py-2 rounded-xl hover:bg-green-50 transition-colors font-semibold">
                Conectar Ahora
              </button>
            </div>

            {/* My Crews */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <h3 className="text-white mb-4 text-lg">Mis Crews</h3>
              <div className="space-y-3">
                {upcomingCrews.map((crew, idx) => (
                  <div key={idx} className="bg-white/10 rounded-xl p-3 cursor-pointer hover:bg-white/20 transition-all relative">
                    {crew.unread > 0 && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">{crew.unread}</span>
                      </div>
                    )}
                    <p className="text-white text-sm mb-1 pr-6">{crew.name}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-xs">{crew.members} miembros</span>
                      <span className="text-pink-400 text-xs">{crew.date}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-3 text-pink-400 text-sm hover:text-pink-300 transition-colors">
                Ver todos →
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-6 space-y-6">
            {/* Search and Filters */}
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-4 top-4 w-5 h-5 text-white/60" />
                <input
                  type="text"
                  placeholder="¿A qué concierto quieres ir?"
                  className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-white/60 focus:border-pink-400 focus:outline-none transition-all"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex gap-2 flex-1 overflow-x-auto pb-2">
                  <button className="px-4 py-2 bg-pink-500 rounded-full text-white text-sm whitespace-nowrap flex items-center gap-2 shadow-lg">
                    <MapPin className="w-4 h-4" />
                    Bilbao
                  </button>
                  <button className="px-4 py-2 bg-white/10 rounded-full text-white text-sm whitespace-nowrap hover:bg-white/20">
                    Madrid
                  </button>
                  <button className="px-4 py-2 bg-white/10 rounded-full text-white text-sm whitespace-nowrap hover:bg-white/20">
                    Barcelona
                  </button>
                  <button className="px-4 py-2 bg-white/10 rounded-full text-white text-sm whitespace-nowrap hover:bg-white/20">
                    Valencia
                  </button>
                  <button className="px-4 py-2 bg-white/10 rounded-full text-white text-sm whitespace-nowrap hover:bg-white/20">
                    Dublín
                  </button>
                </div>
                <button className="p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Events Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white text-xl">Eventos Recomendados</h2>
                <button className="text-pink-400 text-sm flex items-center gap-1 hover:text-pink-300 transition-colors">
                  <TrendingUp className="w-4 h-4" />
                  Por compatibilidad
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {events.map((event, idx) => (
                  <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-pink-400/50 transition-all cursor-pointer group">
                    {/* Event Image */}
                    <div className="relative h-40 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                      <div className="text-white text-center">
                        <Music className="w-12 h-12 mx-auto mb-2 opacity-50 group-hover:scale-110 transition-transform" />
                        <p className="text-xs opacity-60">{event.genre}</p>
                      </div>
                      <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                        <p className="text-white text-xs">{event.price}</p>
                      </div>
                      <div className="absolute top-2 left-2 bg-green-500 backdrop-blur-sm px-2 py-1 rounded-full">
                        <p className="text-white text-xs font-semibold">{event.compatibility}% match</p>
                      </div>
                    </div>

                    {/* Event Info */}
                    <div className="p-4">
                      <div className="mb-2">
                        <h3 className="text-white text-lg mb-1">{event.artist}</h3>
                        <p className="text-pink-400 text-xs mb-1">{event.genre}</p>
                        <p className="text-white/70 text-sm">{event.date}</p>
                        <p className="text-white/60 text-xs">{event.venue}</p>
                      </div>

                      {/* Attendees */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex -space-x-2">
                          {event.attendees.slice(0, 3).map((_, i) => (
                            <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 border-2 border-purple-900 flex items-center justify-center">
                              <span className="text-white text-xs">{String.fromCharCode(65 + i)}</span>
                            </div>
                          ))}
                        </div>
                        <p className="text-white/80 text-xs">{event.totalGoing} personas van</p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 rounded-lg text-sm hover:from-pink-600 hover:to-purple-600 transition-all">
                          Yo Voy
                        </button>
                        <button className="flex-1 bg-white/10 text-white py-2 rounded-lg text-sm hover:bg-white/20 transition-all">
                          Ver Crew
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-3 space-y-6">
            {/* Trending Events */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <h3 className="text-white mb-4 flex items-center gap-2 text-lg">
                <TrendingUp className="w-5 h-5 text-pink-400" />
                Trending
              </h3>
              <div className="space-y-3">
                {trendingEvents.map((event, idx) => (
                  <div key={idx} className="flex items-center gap-3 cursor-pointer hover:bg-white/10 p-2 rounded-lg transition-all">
                    <div className={`w-12 h-12 bg-gradient-to-br ${event.color} rounded-lg flex items-center justify-center shadow-lg`}>
                      <Music className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm truncate">{event.name}</p>
                      <p className="text-white/60 text-xs">{event.interested} interesados</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Matches */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <h3 className="text-white mb-4 text-lg">Nuevos Matches</h3>
              <div className="space-y-3">
                {recentMatches.map((match, idx) => (
                  <div key={idx} className="flex items-center gap-3 cursor-pointer hover:bg-white/10 p-2 rounded-lg transition-all">
                    <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">{match.name[0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm">{match.name}</p>
                      <p className="text-white/60 text-xs truncate">{match.event} • {match.city}</p>
                    </div>
                    <Heart className="w-5 h-5 text-pink-400 flex-shrink-0" />
                  </div>
                ))}
              </div>
              <button className="w-full mt-3 text-pink-400 text-sm hover:text-pink-300 transition-colors">
                Ver todos →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
