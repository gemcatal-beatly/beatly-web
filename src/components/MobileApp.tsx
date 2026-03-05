import { useState } from 'react';
import { Home, User, MessageCircle, Music, Heart, Search } from 'lucide-react';
import { MobileHome } from './mobile/MobileHome';
import { MobileProfile } from './mobile/MobileProfile';
import { MobileCrewChat } from './mobile/MobileCrewChat';
import { MobileMatches } from './mobile/MobileMatches';
import { MobileSearch } from './mobile/MobileSearch';

interface MobileAppProps {
  onBack: () => void;
}

export function MobileApp({ onBack }: MobileAppProps) {
  const [screen, setScreen] = useState<'home' | 'profile' | 'chat' | 'matches' | 'search'>('home');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      {/* Mobile Frame */}
      <div className="relative">
        {/* Phone Frame */}
        <div className="w-[375px] h-[812px] bg-black rounded-[3rem] p-3 shadow-2xl border-8 border-gray-800">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-10"></div>
          
          {/* Screen */}
          <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
            {screen === 'home' && <MobileHome />}
            {screen === 'profile' && <MobileProfile />}
            {screen === 'chat' && <MobileCrewChat />}
            {screen === 'matches' && <MobileMatches />}
            {screen === 'search' && <MobileSearch />}

            {/* Bottom Navigation */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-md border-t border-white/20">
              <div className="flex justify-around py-3">
                <button 
                  onClick={() => setScreen('home')}
                  className={`flex flex-col items-center gap-1 ${
                    screen === 'home' ? 'text-pink-400' : 'text-white/60'
                  }`}
                >
                  <Music className="w-6 h-6" />
                  <span className="text-xs">Eventos</span>
                </button>
                <button 
                  onClick={() => setScreen('search')}
                  className={`flex flex-col items-center gap-1 ${
                    screen === 'search' ? 'text-pink-400' : 'text-white/60'
                  }`}
                >
                  <Search className="w-6 h-6" />
                  <span className="text-xs">Buscar</span>
                </button>
                <button 
                  onClick={() => setScreen('matches')}
                  className={`flex flex-col items-center gap-1 ${
                    screen === 'matches' ? 'text-pink-400' : 'text-white/60'
                  }`}
                >
                  <Heart className="w-6 h-6" />
                  <span className="text-xs">Matches</span>
                </button>
                <button 
                  onClick={() => setScreen('chat')}
                  className={`flex flex-col items-center gap-1 ${
                    screen === 'chat' ? 'text-pink-400' : 'text-white/60'
                  }`}
                >
                  <MessageCircle className="w-6 h-6" />
                  <span className="text-xs">Chats</span>
                </button>
                <button 
                  onClick={() => setScreen('profile')}
                  className={`flex flex-col items-center gap-1 ${
                    screen === 'profile' ? 'text-pink-400' : 'text-white/60'
                  }`}
                >
                  <User className="w-6 h-6" />
                  <span className="text-xs">Perfil</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-white/60 text-sm mt-6 text-center max-w-md">
        Vista móvil de BEATLY - Conecta con personas para ir a conciertos
      </p>
    </div>
  );
}
