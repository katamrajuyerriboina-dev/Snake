import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "SIGNAL_01",
    artist: "VOID_CORE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "SIGNAL_02",
    artist: "STATIC_PULSE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "SIGNAL_03",
    artist: "GHOST_DATA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00ff00"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setDuration(total);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-[400px] bg-black border-2 border-glitch-cyan p-6 relative overflow-hidden screen-tear">
      <div className="absolute inset-0 static-noise" />

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />

      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="w-20 h-20 bg-void border-2 border-glitch-magenta flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="flex items-center justify-center"
            >
              <Music size={40} className="text-glitch-cyan" />
            </motion.div>
          </AnimatePresence>
          
          {isPlaying && (
            <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-1 h-6 items-end">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                  key={i}
                  animate={{ height: [4, 20, 8, 24, 4] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 0.2 + i * 0.05,
                    ease: "linear" 
                  }}
                  className="w-1.5 bg-glitch-magenta"
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
            >
              <h3 className="text-2xl font-bold truncate glitch-text text-glitch-cyan">{currentTrack.title}</h3>
              <p className="text-sm text-glitch-magenta uppercase tracking-widest truncate">SOURCE::{currentTrack.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mb-6 relative z-10">
        <div className="h-2 bg-void border border-glitch-cyan relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-glitch-cyan"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-glitch-magenta uppercase tracking-widest">
          <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 relative z-10">
        <button 
          onClick={skipBackward}
          className="p-2 text-glitch-cyan hover:text-glitch-magenta transition-colors"
        >
          <SkipBack size={32} />
        </button>

        <button
          onClick={togglePlay}
          className="w-16 h-16 border-4 border-glitch-magenta flex items-center justify-center bg-void hover:bg-glitch-magenta hover:text-void transition-all duration-75"
        >
          {isPlaying ? (
            <Pause size={32} fill="currentColor" />
          ) : (
            <Play size={32} fill="currentColor" className="ml-1" />
          )}
        </button>

        <button 
          onClick={skipForward}
          className="p-2 text-glitch-cyan hover:text-glitch-magenta transition-colors"
        >
          <SkipForward size={32} />
        </button>
      </div>

      <div className="mt-4 text-[10px] text-glitch-cyan/30 uppercase text-center tracking-widest">
        ENCODING_STREAM::STABLE
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  if (isNaN(seconds)) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
