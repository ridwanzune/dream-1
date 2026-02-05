
import React from 'react';

interface ZoomControlsProps {
    onZoomIn: () => void;
    onZoomOut: () => void;
    onReset: () => void;
}

const ZoomControls: React.FC<ZoomControlsProps> = ({ onZoomIn, onZoomOut, onReset }) => {
    const buttonStyle = {
        background: 'linear-gradient(145deg, #5c4033, #3d2b1f)',
        border: '2px solid #2d1e16',
        color: '#f3e5ab',
        fontFamily: 'Orbitron, sans-serif',
    };

    return (
        <div className="fixed bottom-10 sm:bottom-12 right-1.5 sm:right-4 z-[2000] flex flex-col gap-1 sm:gap-2">
            <button
                onClick={onZoomIn}
                className="group relative flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] overflow-hidden"
                style={buttonStyle}
                aria-label="Zoom In"
            >
                <div className="absolute inset-0 rounded-lg opacity-20 pointer-events-none bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]" />
                <div className="absolute inset-px rounded-[6px] border border-white/10 pointer-events-none" />
                <span className="text-lg sm:text-2xl font-bold relative z-10 group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">+</span>
            </button>

            <button
                onClick={onZoomOut}
                className="group relative flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] overflow-hidden"
                style={buttonStyle}
                aria-label="Zoom Out"
            >
                <div className="absolute inset-0 rounded-lg opacity-20 pointer-events-none bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]" />
                <div className="absolute inset-px rounded-[6px] border border-white/10 pointer-events-none" />
                <span className="text-lg sm:text-2xl font-bold relative z-10 group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">−</span>
            </button>

            <button
                onClick={onReset}
                className="group relative flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] overflow-hidden"
                style={buttonStyle}
                aria-label="Reset View"
            >
                <div className="absolute inset-0 rounded-lg opacity-20 pointer-events-none bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]" />
                <div className="absolute inset-px rounded-[6px] border border-white/10 pointer-events-none" />
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 sm:w-[20px] sm:h-[20px] group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                    <path d="M3 3v5h5"></path>
                </svg>
            </button>
        </div>
    );
};

export default ZoomControls;
