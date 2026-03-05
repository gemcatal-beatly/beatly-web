import { useState } from 'react';
import { Smartphone, Monitor } from 'lucide-react';
import { BeatlyLogo } from './components/BeatlyLogo';
import { LogoDownload } from './components/LogoDownload';
import { MobileApp } from './components/MobileApp';
import { DesktopApp } from './components/DesktopApp';

export default function App() {
  const [view, setView] = useState<'logo' | 'mobile' | 'desktop'>('mobile');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900">
      {view === 'logo' && (
        <div className="min-h-screen flex flex-col items-center justify-center p-8">
          <BeatlyLogo />
          <div className="mt-12 max-w-2xl">
            <LogoDownload />
          </div>
          
          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setView('mobile')}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-2xl flex items-center gap-3 transition-all shadow-lg"
            >
              <Smartphone className="w-6 h-6" />
              <span>Ver App Móvil</span>
            </button>
            <button
              onClick={() => setView('desktop')}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-2xl flex items-center gap-3 transition-all shadow-lg"
            >
              <Monitor className="w-6 h-6" />
              <span>Ver App Web</span>
            </button>
          </div>
        </div>
      )}

      {view === 'mobile' && (
        <MobileApp onBack={() => setView('logo')} />
      )}

      {view === 'desktop' && (
        <DesktopApp onBack={() => setView('logo')} />
      )}

      {/* View Switcher - Always visible */}
      {view !== 'logo' && (
        <div className="fixed top-4 left-4 z-50 flex gap-2 bg-black/30 backdrop-blur-md rounded-full p-2">
          <button
            onClick={() => setView('logo')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all text-sm"
          >
            Logo
          </button>
          <button
            onClick={() => setView('mobile')}
            className={`px-4 py-2 rounded-full transition-all text-sm ${
              view === 'mobile'
                ? 'bg-pink-500 text-white'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Smartphone className="w-4 h-4" />
          </button>
          <button
            onClick={() => setView('desktop')}
            className={`px-4 py-2 rounded-full transition-all text-sm ${
              view === 'desktop'
                ? 'bg-purple-500 text-white'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Monitor className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
