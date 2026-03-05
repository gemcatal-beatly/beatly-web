import { Search, Filter, Calendar, MapPin, Music, TrendingUp } from 'lucide-react';

export function MobileSearch() {
  const genres = [
    'Rock', 'Pop', 'Indie', 'Electrónica', 'Hip Hop', 
    'Reggaeton', 'Jazz', 'Metal', 'Folk', 'R&B'
  ];

  const popularSearches = [
    { name: 'Mad Cool Festival', type: 'Festival', attendees: 589 },
    { name: 'Sónar Barcelona', type: 'Festival', attendees: 423 },
    { name: 'Primavera Sound', type: 'Festival', attendees: 756 },
    { name: 'FIB Benicàssim', type: 'Festival', attendees: 312 }
  ];

  const upcomingEvents = [
    { artist: 'Bad Bunny', date: '10 Jun', city: 'Madrid', genre: 'Reggaeton' },
    { artist: 'Taylor Swift', date: '15 Jun', city: 'Barcelona', genre: 'Pop' },
    { artist: 'Metallica', date: '20 Jun', city: 'Bilbao', genre: 'Metal' },
    { artist: 'Dua Lipa', date: '25 Jun', city: 'Valencia', genre: 'Pop' }
  ];

  return (
    <div className="w-full h-full bg-gradient-to-b from-purple-900 via-purple-800 to-pink-900 overflow-y-auto pb-20">
      {/* Header */}
      <div className="p-4 bg-black/20 backdrop-blur-md sticky top-0 z-10">
        <h1 className="text-2xl text-white mb-4">
          <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Buscar
          </span>
        </h1>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-3 w-5 h-5 text-white/60" />
          <input
            type="text"
            placeholder="Buscar eventos, artistas, festivales..."
            className="w-full bg-white/10 border border-white/20 rounded-full py-3 pl-12 pr-4 text-white placeholder-white/60"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-white/10 rounded-full py-2 text-white text-sm flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4" />
            Fecha
          </button>
          <button className="flex-1 bg-white/10 rounded-full py-2 text-white text-sm flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4" />
            Ciudad
          </button>
          <button className="flex-1 bg-white/10 rounded-full py-2 text-white text-sm flex items-center justify-center gap-2">
            <Filter className="w-4 h-4" />
            Filtros
          </button>
        </div>
      </div>

      {/* Genres */}
      <div className="px-4 mb-6">
        <h2 className="text-white text-lg mb-3">Buscar por Género</h2>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre, idx) => (
            <button 
              key={idx}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm hover:bg-pink-500 hover:border-pink-400 transition-all"
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Popular Searches */}
      <div className="px-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-pink-400" />
          <h2 className="text-white text-lg">Tendencias</h2>
        </div>
        <div className="space-y-2">
          {popularSearches.map((search, idx) => (
            <div 
              key={idx}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-white/20 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Music className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white">{search.name}</p>
                  <p className="text-white/60 text-xs">{search.type}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-pink-400 text-sm">{search.attendees}</p>
                <p className="text-white/60 text-xs">interesados</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="px-4 pb-6">
        <h2 className="text-white text-lg mb-3">Próximos Eventos</h2>
        <div className="space-y-2">
          {upcomingEvents.map((event, idx) => (
            <div 
              key={idx}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-white/20 transition-all"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <Music className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white">{event.artist}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-pink-400 text-xs">{event.genre}</span>
                  <span className="text-white/60 text-xs">•</span>
                  <span className="text-white/60 text-xs">{event.city}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-white/70 text-xs">
                  <Calendar className="w-3 h-3" />
                  <span>{event.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
