'use client';

import { useEffect, useRef, useState } from 'react';

const CELL_SIZE = 20;
const GRID_WIDTH = 28;
const GRID_HEIGHT = 31;

// Game map (1 = wall, 0 = empty, 2 = dot, 3 = power pellet)
const MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,3,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,1,1,1,0,0,1,1,1,0,1,1,2,1,0,0,0,0,0],
  [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,0,2,0,0,0,1,0,0,0,0,0,0,1,0,0,0,2,0,0,0,0,0,0],
  [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,0,0,0,0,0],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,2,2,1,1,2,2,2,2,2,2,2,0,0,2,2,2,2,2,2,2,1,1,2,2,3,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

interface Position {
  x: number;
  y: number;
}

interface Ghost {
  position: Position;
  color: string;
  direction: Position;
}

export default function PacmanGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  
  const pacmanRef = useRef<Position>({ x: 14, y: 23 });
  const directionRef = useRef<Position>({ x: 0, y: 0 });
  const nextDirectionRef = useRef<Position>({ x: 0, y: 0 });
  const mapRef = useRef(MAP.map(row => [...row]));
  const animationRef = useRef<number>();
  const mouthOpenRef = useRef(true);
  const frameCountRef = useRef(0);
  
  const ghostsRef = useRef<Ghost[]>([
    { position: { x: 13, y: 14 }, color: '#FF6B6B', direction: { x: 1, y: 0 } },
    { position: { x: 14, y: 14 }, color: '#C084FC', direction: { x: -1, y: 0 } },
    { position: { x: 13, y: 15 }, color: '#4ECDC4', direction: { x: 0, y: -1 } },
    { position: { x: 14, y: 15 }, color: '#FFE66D', direction: { x: 0, y: 1 } },
  ]);
  const powerModeRef = useRef(false);
  const powerModeTimerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const keyDirections: { [key: string]: Position } = {
        'ArrowUp': { x: 0, y: -1 },
        'ArrowDown': { x: 0, y: 1 },
        'ArrowLeft': { x: -1, y: 0 },
        'ArrowRight': { x: 1, y: 0 },
        'w': { x: 0, y: -1 },
        's': { x: 0, y: 1 },
        'a': { x: -1, y: 0 },
        'd': { x: 1, y: 0 },
      };

      if (keyDirections[e.key]) {
        e.preventDefault();
        nextDirectionRef.current = keyDirections[e.key];
      }

      if (e.key === ' ' && (gameOver || gameWon)) {
        resetGame();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameOver, gameWon]);

  const resetGame = () => {
    pacmanRef.current = { x: 14, y: 23 };
    directionRef.current = { x: 0, y: 0 };
    nextDirectionRef.current = { x: 0, y: 0 };
    mapRef.current = MAP.map(row => [...row]);
    setScore(0);
    setGameOver(false);
    setGameWon(false);
    powerModeRef.current = false;
    if (powerModeTimerRef.current) clearTimeout(powerModeTimerRef.current);
    
    ghostsRef.current = [
      { position: { x: 13, y: 14 }, color: '#FF6B6B', direction: { x: 1, y: 0 } },
      { position: { x: 14, y: 14 }, color: '#C084FC', direction: { x: -1, y: 0 } },
      { position: { x: 13, y: 15 }, color: '#4ECDC4', direction: { x: 0, y: -1 } },
      { position: { x: 14, y: 15 }, color: '#FFE66D', direction: { x: 0, y: 1 } },
    ];
  };

  const canMove = (x: number, y: number): boolean => {
    if (x < 0 || x >= GRID_WIDTH || y < 0 || y >= GRID_HEIGHT) return false;
    return mapRef.current[y][x] !== 1;
  };

  const moveGhosts = () => {
    ghostsRef.current.forEach(ghost => {
      const possibleDirections: Position[] = [
        { x: 0, y: -1 },
        { x: 0, y: 1 },
        { x: -1, y: 0 },
        { x: 1, y: 0 },
      ].filter(dir => {
        const newX = ghost.position.x + dir.x;
        const newY = ghost.position.y + dir.y;
        return canMove(newX, newY);
      });

      if (possibleDirections.length > 0) {
        if (Math.random() < 0.7) {
          const dx = pacmanRef.current.x - ghost.position.x;
          const dy = pacmanRef.current.y - ghost.position.y;
          
          let targetDir = possibleDirections[0];
          let minDist = Infinity;
          
          possibleDirections.forEach(dir => {
            const dist = Math.abs(dx - dir.x) + Math.abs(dy - dir.y);
            if ((powerModeRef.current && dist > minDist) || (!powerModeRef.current && dist < minDist)) {
              minDist = dist;
              targetDir = dir;
            }
          });
          
          ghost.direction = targetDir;
        } else {
          ghost.direction = possibleDirections[Math.floor(Math.random() * possibleDirections.length)];
        }
      }

      ghost.position.x += ghost.direction.x;
      ghost.position.y += ghost.direction.y;
    });
  };

  const checkCollision = () => {
    ghostsRef.current.forEach((ghost, index) => {
      if (ghost.position.x === pacmanRef.current.x && ghost.position.y === pacmanRef.current.y) {
        if (powerModeRef.current) {
          setScore(prev => prev + 200);
          ghost.position = { x: 14, y: 14 };
          ghost.direction = { x: 1, y: 0 };
        } else {
          setGameOver(true);
        }
      }
    });
  };

  const gameLoop = () => {
    if (gameOver || gameWon) return;

    frameCountRef.current++;
    
    if (frameCountRef.current % 5 === 0) {
      mouthOpenRef.current = !mouthOpenRef.current;
    }

    if (frameCountRef.current % 8 === 0) {
      moveGhosts();
      checkCollision();
    }

    if (frameCountRef.current % 4 === 0) {
      if (nextDirectionRef.current.x !== 0 || nextDirectionRef.current.y !== 0) {
        const nextX = pacmanRef.current.x + nextDirectionRef.current.x;
        const nextY = pacmanRef.current.y + nextDirectionRef.current.y;
        if (canMove(nextX, nextY)) {
          directionRef.current = { ...nextDirectionRef.current };
        }
      }

      const newX = pacmanRef.current.x + directionRef.current.x;
      const newY = pacmanRef.current.y + directionRef.current.y;

      if (canMove(newX, newY)) {
        pacmanRef.current.x = newX;
        pacmanRef.current.y = newY;

        const cell = mapRef.current[newY][newX];
        if (cell === 2) {
          mapRef.current[newY][newX] = 0;
          setScore(prev => prev + 10);
        } else if (cell === 3) {
          mapRef.current[newY][newX] = 0;
          setScore(prev => prev + 50);
          powerModeRef.current = true;
          if (powerModeTimerRef.current) clearTimeout(powerModeTimerRef.current);
          powerModeTimerRef.current = setTimeout(() => {
            powerModeRef.current = false;
          }, 5000);
        }

        checkCollision();

        const hasDotsLeft = mapRef.current.some(row => row.some(cell => cell === 2 || cell === 3));
        if (!hasDotsLeft) {
          setGameWon(true);
        }
      }
    }

    draw();
    animationRef.current = requestAnimationFrame(gameLoop);
  };

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0a0a15';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    mapRef.current.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell === 1) {
          const gradient = ctx.createLinearGradient(
            x * CELL_SIZE, 
            y * CELL_SIZE, 
            x * CELL_SIZE + CELL_SIZE, 
            y * CELL_SIZE + CELL_SIZE
          );
          gradient.addColorStop(0, '#6366F1');
          gradient.addColorStop(1, '#4F46E5');
          ctx.fillStyle = gradient;
          ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
          ctx.strokeStyle = '#818CF8';
          ctx.lineWidth = 1;
          ctx.strokeRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        } else if (cell === 2) {
          ctx.fillStyle = '#F59E0B';
          ctx.shadowColor = '#F59E0B';
          ctx.shadowBlur = 3;
          ctx.beginPath();
          ctx.arc(x * CELL_SIZE + CELL_SIZE / 2, y * CELL_SIZE + CELL_SIZE / 2, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else if (cell === 3) {
          ctx.fillStyle = '#10B981';
          ctx.shadowColor = '#10B981';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(x * CELL_SIZE + CELL_SIZE / 2, y * CELL_SIZE + CELL_SIZE / 2, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });
    });

    ghostsRef.current.forEach(ghost => {
      ctx.fillStyle = powerModeRef.current ? '#3B82F6' : ghost.color;
      ctx.shadowColor = powerModeRef.current ? '#3B82F6' : ghost.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(
        ghost.position.x * CELL_SIZE + CELL_SIZE / 2,
        ghost.position.y * CELL_SIZE + CELL_SIZE / 2,
        CELL_SIZE / 2 - 2,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.shadowBlur = 0;

      if (powerModeRef.current) {
        ctx.fillStyle = '#FFF';
        ctx.fillRect(ghost.position.x * CELL_SIZE + 5, ghost.position.y * CELL_SIZE + 6, 3, 3);
        ctx.fillRect(ghost.position.x * CELL_SIZE + 12, ghost.position.y * CELL_SIZE + 6, 3, 3);
      }
    });

    ctx.fillStyle = '#FBBF24';
    ctx.shadowColor = '#FBBF24';
    ctx.shadowBlur = 15;
    ctx.beginPath();
    
    let startAngle = 0.2;
    let endAngle = Math.PI * 2 - 0.2;
    
    if (directionRef.current.x === 1) {
      startAngle = 0.2;
      endAngle = Math.PI * 2 - 0.2;
    } else if (directionRef.current.x === -1) {
      startAngle = Math.PI + 0.2;
      endAngle = Math.PI - 0.2;
    } else if (directionRef.current.y === -1) {
      startAngle = Math.PI * 1.5 + 0.2;
      endAngle = Math.PI * 1.5 - 0.2;
    } else if (directionRef.current.y === 1) {
      startAngle = Math.PI * 0.5 + 0.2;
      endAngle = Math.PI * 0.5 - 0.2;
    }

    if (!mouthOpenRef.current) {
      startAngle = 0;
      endAngle = Math.PI * 2;
    }

    ctx.arc(
      pacmanRef.current.x * CELL_SIZE + CELL_SIZE / 2,
      pacmanRef.current.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 2 - 2,
      startAngle,
      endAngle
    );
    ctx.lineTo(
      pacmanRef.current.x * CELL_SIZE + CELL_SIZE / 2,
      pacmanRef.current.y * CELL_SIZE + CELL_SIZE / 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;
  };

  useEffect(() => {
    gameLoop();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (powerModeTimerRef.current) {
        clearTimeout(powerModeTimerRef.current);
      }
    };
  }, [gameOver, gameWon]);

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px'
    }}>
      <h1 style={{ 
        background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '20px', 
        fontSize: '3rem',
        fontWeight: 'bold',
        textShadow: '0 0 30px rgba(251, 191, 36, 0.3)'
      }}>HIT-MAN</h1>
      
      <div style={{ marginBottom: '20px', fontSize: '1.5rem', fontWeight: '600' }}>
        <span style={{ color: '#F59E0B' }}>Score: {score}</span>
        {powerModeRef.current && <span style={{ 
          color: '#10B981', 
          marginLeft: '20px',
          textShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
        }}>⚡ POWER MODE!</span>}
      </div>

      <canvas
        ref={canvasRef}
        width={GRID_WIDTH * CELL_SIZE}
        height={GRID_HEIGHT * CELL_SIZE}
        style={{ 
          border: '3px solid #6366F1', 
          backgroundColor: '#0a0a15',
          borderRadius: '12px',
          boxShadow: '0 0 40px rgba(99, 102, 241, 0.4), inset 0 0 20px rgba(99, 102, 241, 0.1)'
        }}
      />

      {gameOver && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <h2 style={{ 
            color: '#EF4444', 
            fontSize: '2rem',
            textShadow: '0 0 20px rgba(239, 68, 68, 0.5)'
          }}>GAME OVER!</h2>
          <p style={{ color: '#D1D5DB', marginTop: '10px' }}>Press SPACE to restart</p>
        </div>
      )}

      {gameWon && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <h2 style={{ 
            color: '#10B981', 
            fontSize: '2rem',
            textShadow: '0 0 20px rgba(16, 185, 129, 0.5)'
          }}>🎉 YOU WON!</h2>
          <p style={{ color: '#D1D5DB', marginTop: '10px' }}>Press SPACE to play again</p>
        </div>
      )}

      <div style={{ marginTop: '20px', color: '#E5E7EB', textAlign: 'center' }}>
        <p style={{ fontWeight: '500' }}>Use Arrow Keys or WASD to move</p>
        <p style={{ fontSize: '0.9rem', marginTop: '5px', color: '#9CA3AF' }}>
          Eat all dots to win! Collect power pellets to eat ghosts!
        </p>
      </div>
    </div>
  );
}
