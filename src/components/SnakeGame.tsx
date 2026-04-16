import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 120;

interface Point {
  x: number;
  y: number;
}

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateTimeRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 1);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const update = (time: number) => {
      if (time - lastUpdateTimeRef.current > GAME_SPEED) {
        moveSnake();
        lastUpdateTimeRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(update);
    };

    gameLoopRef.current = requestAnimationFrame(update);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid (jarring)
    ctx.strokeStyle = 'rgba(255, 0, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw food (glitching)
    ctx.fillStyle = Math.random() > 0.9 ? '#fff' : '#ff00ff';
    ctx.fillRect(
      food.x * cellSize + 2,
      food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );

    // Draw snake (cyan/magenta contrast)
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#ff00ff';
      
      // Add jitter to head
      const jitterX = isHead ? (Math.random() - 0.5) * 2 : 0;
      const jitterY = isHead ? (Math.random() - 0.5) * 2 : 0;

      ctx.fillRect(
        segment.x * cellSize + 1 + jitterX,
        segment.y * cellSize + 1 + jitterY,
        cellSize - 2,
        cellSize - 2
      );
    });
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-4 screen-tear">
      <div className="flex justify-between w-full max-w-[400px] border-b border-glitch-magenta pb-2">
        <div className="flex flex-col">
          <span className="text-[12px] uppercase text-glitch-magenta">DATA_STREAM::SCORE</span>
          <span className="text-3xl glitch-text">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[12px] uppercase text-glitch-magenta">SYSTEM_STATUS</span>
          <span className={`text-xl uppercase ${isPaused ? 'text-white' : 'text-glitch-cyan'}`}>
            {isPaused ? 'HALTED' : 'EXECUTING'}
          </span>
        </div>
      </div>

      <div className="relative glitch-border p-1 bg-void">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="bg-black cursor-crosshair"
          onClick={() => setIsPaused(false)}
        />

        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-void/80 backdrop-grayscale"
            >
              <div className="text-center p-8 border-2 border-glitch-magenta bg-black">
                {isGameOver ? (
                  <>
                    <h2 className="text-5xl font-bold text-glitch-magenta mb-4 glitch-text">CRITICAL_FAILURE</h2>
                    <p className="text-glitch-cyan mb-8 text-xl">ENTITY_TERMINATED::RESTART?</p>
                    <button
                      onClick={resetGame}
                      className="px-8 py-3 bg-glitch-magenta text-void hover:bg-glitch-cyan transition-all duration-100 uppercase text-2xl font-bold"
                    >
                      INITIALIZE_NEW_INSTANCE
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-5xl font-bold text-glitch-cyan mb-4 glitch-text">PROCESS_SUSPENDED</h2>
                    <p className="text-glitch-magenta mb-8 text-xl">AWAITING_INPUT_SIGNAL</p>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="px-8 py-3 bg-glitch-cyan text-void hover:bg-glitch-magenta transition-all duration-100 uppercase text-2xl font-bold"
                    >
                      RESUME_EXECUTION
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-xs text-glitch-magenta/50 uppercase tracking-widest mt-2">
        [CMD::ARROWS] MOVE_ENTITY | [CMD::SPACE] TOGGLE_STATE
      </div>
    </div>
  );
}
