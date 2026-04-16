import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Static Noise Overlay */}
      <div className="absolute inset-0 static-noise opacity-10 pointer-events-none z-50" />
      
      {/* Jarring Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-glitch-magenta opacity-20 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-64 h-2 bg-glitch-cyan opacity-10 rotate-45" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-glitch-magenta opacity-5" />
      </div>

      <motion.header 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-12 text-center relative z-10 screen-tear"
      >
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase glitch-text">
          VOID_RUNNER::0.1
        </h1>
        <div className="flex items-center justify-center gap-4 mt-4">
          <span className="text-glitch-magenta text-sm uppercase tracking-[0.5em]">SYSTEM_INITIALIZED</span>
          <div className="h-[2px] w-12 bg-glitch-cyan" />
          <span className="text-glitch-magenta text-sm uppercase tracking-[0.5em]">AWAITING_COMMAND</span>
        </div>
      </motion.header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start relative z-10">
        {/* Primary Execution Unit (Game) */}
        <motion.section 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center"
        >
          <div className="w-full mb-4 flex items-center gap-2">
            <div className="w-3 h-3 bg-glitch-magenta animate-ping" />
            <h2 className="text-xl uppercase text-glitch-cyan tracking-widest">CORE_LOGIC_UNIT</h2>
          </div>
          <SnakeGame />
        </motion.section>

        {/* Secondary Processing Unit (Music & Data) */}
        <motion.section 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-12"
        >
          <div className="hidden lg:block">
            <h2 className="text-xl uppercase text-glitch-magenta tracking-widest mb-4">SIGNAL_DECODER</h2>
            <MusicPlayer />
          </div>

          <div className="bg-black border-2 border-glitch-magenta p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-glitch-magenta/20" />
            <h2 className="text-xl uppercase text-glitch-cyan tracking-widest mb-6">ARCHIVED_METRICS</h2>
            <div className="space-y-4">
              {[
                { id: 'X-99', val: '001240', status: 'STABLE' },
                { id: 'Y-01', val: '000980', status: 'CORRUPTED' },
                { id: 'Z-44', val: '000850', status: 'STABLE' },
              ].map((entry, i) => (
                <div key={i} className="flex justify-between items-center font-mono text-lg border-b border-glitch-cyan/10 pb-2">
                  <span className="text-glitch-magenta">ID::{entry.id}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-white">{entry.val}</span>
                    <span className={`text-[10px] px-1 border ${entry.status === 'STABLE' ? 'border-glitch-cyan text-glitch-cyan' : 'border-red-500 text-red-500'}`}>
                      {entry.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-[10px] text-glitch-magenta/40 uppercase tracking-tighter">
              LOG_DUMP_COMPLETE::0x44F2
            </div>
          </div>
        </motion.section>

        {/* Mobile Signal Decoder */}
        <div className="lg:hidden flex flex-col items-center w-full">
          <h2 className="text-xl uppercase text-glitch-magenta tracking-widest mb-4">SIGNAL_DECODER</h2>
          <MusicPlayer />
        </div>
      </main>

      <footer className="mt-16 text-xs font-mono uppercase tracking-[0.8em] text-glitch-cyan/20 relative z-10">
        TERMINAL_SESSION_ACTIVE | NO_USER_DETECTED
      </footer>
    </div>
  );
}
