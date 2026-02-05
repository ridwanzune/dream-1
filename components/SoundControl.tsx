
import React from 'react';

interface SoundControlProps {
  isMuted: boolean;
  onToggle: () => void;
}

const SoundOnIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
  </svg>
);

const SoundOffIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <line x1="23" y1="9" x2="17" y2="15"></line>
    <line x1="17" y1="9" x2="23" y2="15"></line>
  </svg>
);


const SoundControl: React.FC<SoundControlProps> = ({ isMuted, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
      className="fixed bottom-10 sm:bottom-12 left-2 sm:left-4 z-[2000] group"
    >
      {/* Premium Woody Container */}
      <div
        className="relative flex items-center justify-center p-2 sm:p-3.5 rounded-lg transition-all duration-300 transform group-hover:-translate-y-1 group-hover:scale-105 active:scale-95 shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)]"
        style={{
          background: 'linear-gradient(145deg, #5c4033, #3d2b1f)',
          border: '2px solid #2d1e16',
        }}
      >
        {/* Subtle Wood Grain Overlay Effect */}
        <div className="absolute inset-0 rounded-lg opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]" />
        </div>

        {/* Polished Edge Highlight */}
        <div className="absolute inset-px rounded-[6px] border border-white/10 pointer-events-none" />

        {/* Icon with Gold/Ivory finish - resized for mobile */}
        <div
          className="relative z-10 transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.4)] scale-75 sm:scale-100"
          style={{ color: '#f3e5ab' }} // Ivory/Gold color
        >
          {isMuted ? <SoundOffIcon /> : <SoundOnIcon />}
        </div>

        {/* Status Indicator */}
        {!isMuted && (
          <div className="absolute -top-1 -right-1 flex h-1.5 w-1.5 sm:h-2.5 sm:w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></span>
          </div>
        )}
      </div>

      {/* Shadow Bottom (3D Depth) */}
      <div className="absolute -bottom-1 left-1 right-1 h-2 bg-black/40 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  );
};

export default SoundControl;
