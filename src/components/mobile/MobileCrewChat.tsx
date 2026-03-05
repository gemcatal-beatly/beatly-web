import { ArrowLeft, Send, MoreVertical, MapPin, Calendar, Ticket, Image, Smile } from 'lucide-react';

export function MobileCrewChat() {
  const messages = [
    {
      sender: 'Sistema',
      text: '¡Se ha creado el grupo "The Cure Bilbao Crew"! 🎉',
      time: '10:30',
      isSystem: true
    },
    {
      sender: 'Lucía',
      avatar: 'L',
      text: '¡Hola! Super emocionada por el concierto 🎸',
      time: '10:32'
    },
    {
      sender: 'Marta',
      avatar: 'M',
      text: 'Yo también! Hace años que quiero verlos en directo',
      time: '10:33'
    },
    {
      sender: 'Sistema',
      text: '💭 Pregunta rompehielo: ¿Cuál es vuestra canción favorita de The Cure?',
      time: '10:33',
      isSystem: true
    },
    {
      sender: 'Clara',
      avatar: 'C',
      text: 'Para mí "Just Like Heaven" sin duda! ❤️',
      time: '10:35',
      isMe: true
    },
    {
      sender: 'Lucía',
      avatar: 'L',
      text: 'Pictures of You me pone los pelos de punta cada vez',
      time: '10:36'
    },
    {
      sender: 'Marta',
      avatar: 'M',
      text: 'Yo soy más de Friday I\'m in Love 😊',
      time: '10:37'
    },
    {
      sender: 'Marta',
      avatar: 'M',
      text: 'Oye, ¿quedamos antes en algún sitio?',
      time: '10:38'
    },
    {
      sender: 'Clara',
      avatar: 'C',
      text: 'Buena idea! Conozco un bar cerca del Arena que está genial',
      time: '10:40',
      isMe: true
    },
    {
      sender: 'Lucía',
      avatar: 'L',
      text: '¡Perfecto! ¿A qué hora quedamos?',
      time: '10:41'
    }
  ];

  const quickSuggestions = [
    '¿Vais en coche? 🚗',
    '¿Dónde nos vemos? 📍',
    '¿Qué lleváis puesto? 👕',
    '¿Tenéis entrada ya? 🎫'
  ];

  return (
    <div className="w-full h-full bg-gradient-to-b from-purple-900 via-purple-800 to-pink-900 flex flex-col">
      {/* Header */}
      <div className="bg-black/30 backdrop-blur-md border-b border-white/20 p-4">
        <div className="flex items-center gap-3">
          <button className="text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h2 className="text-white">The Cure Bilbao Crew</h2>
            <p className="text-white/60 text-xs">Lucía, Marta y tú</p>
          </div>
          <button className="text-white">
            <MoreVertical className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Event Info Card */}
      <div className="m-4 bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-md border border-white/20 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Ticket className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white mb-1">The Cure</h3>
            <div className="flex items-center gap-1 text-white/70 text-xs mb-1">
              <Calendar className="w-3 h-3" />
              <span>15 Mayo 2026 - 21:00</span>
            </div>
            <div className="flex items-center gap-1 text-white/70 text-xs">
              <MapPin className="w-3 h-3" />
              <span>Bilbao Arena</span>
            </div>
          </div>
          <button className="px-3 py-1 bg-green-500/20 border border-green-400/50 rounded-full text-green-300 text-xs whitespace-nowrap">
            Ver detalles
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        {messages.map((message, idx) => (
          <div key={idx} className={`flex ${message.isMe ? 'justify-end' : 'justify-start'} ${message.isSystem ? 'justify-center' : ''}`}>
            {message.isSystem ? (
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full max-w-[80%]">
                <p className="text-white/70 text-xs text-center">{message.text}</p>
              </div>
            ) : (
              <div className={`flex gap-2 max-w-[75%] ${message.isMe ? 'flex-row-reverse' : ''}`}>
                {!message.isMe && (
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs">{message.avatar}</span>
                  </div>
                )}
                <div>
                  {!message.isMe && (
                    <p className="text-white/60 text-xs mb-1 px-2">{message.sender}</p>
                  )}
                  <div className={`${message.isMe ? 'bg-gradient-to-r from-pink-500 to-purple-500' : 'bg-white/10'} backdrop-blur-sm rounded-2xl px-4 py-2`}>
                    <p className="text-white text-sm">{message.text}</p>
                  </div>
                  <p className="text-white/40 text-xs mt-1 px-2">{message.time}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Suggestions */}
      <div className="px-4 pb-3">
        <p className="text-white/60 text-xs mb-2">Sugerencias rápidas:</p>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {quickSuggestions.map((suggestion, idx) => (
            <button 
              key={idx}
              className="px-3 py-2 bg-white/10 rounded-full text-white text-xs whitespace-nowrap border border-white/20 hover:bg-white/20"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="bg-black/30 backdrop-blur-md border-t border-white/20 p-4">
        <div className="flex items-center gap-3">
          <button className="text-white/60">
            <Image className="w-6 h-6" />
          </button>
          <button className="text-white/60">
            <Smile className="w-6 h-6" />
          </button>
          <input
            type="text"
            placeholder="Escribe un mensaje..."
            className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-white placeholder-white/60 text-sm"
          />
          <button className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
