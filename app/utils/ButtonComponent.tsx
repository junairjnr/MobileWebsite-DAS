'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);

  const phoneNumber = "919539018161";
  const defaultMessage = encodeURIComponent(
    "Hello, I am interested in your products. Please share more details."
  );

  return (
    <div className="fixed bottom-6 right-6 z-[999] group">
      <a
        href={`https://wa.me/${phoneNumber}?text=${defaultMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative flex items-center justify-center 
                   w-16 h-16 
                   bg-[#25D366] hover:bg-[#22c55e] 
                   rounded-full 
                   shadow-2xl shadow-green-600/50 
                   hover:shadow-green-500/60
                   transition-all duration-300 
                   hover:scale-110 active:scale-95"
        aria-label="Chat with us on WhatsApp"
      >
        {/* Main Icon */}
        <MessageCircle 
          className="w-9 h-9 text-white" 
          strokeWidth={2.25}
        />

        {/* Subtle pulse ring */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
      </a>

      {/* Tooltip */}
      <div
        className={`absolute bottom-20 right-2 bg-zinc-900 text-white text-sm 
                   px-5 py-3 rounded-2xl shadow-2xl whitespace-nowrap
                   transition-all duration-300 pointer-events-none border border-zinc-700
                   ${isHovered 
                     ? 'opacity-100 translate-y-0 scale-100' 
                     : 'opacity-0 translate-y-3 scale-95'}`}
      >
        Chat with us on WhatsApp
        {/* Tooltip Arrow */}
        <div className="absolute -bottom-1 right-6 w-3 h-3 bg-zinc-900 border-r border-b border-zinc-700 rotate-45" />
      </div>
    </div>
  );
}