import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export default function BreakItIfYouCan() {
  const canvasRef = useRef(null);
  const [activeBricks, setActiveBricks] = useState(247);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = 900;
    const height = 360;
    canvas.width = width;
    canvas.height = height;

    // Generate bricks for "AI THAT" and "SHIPS" on two lines matching frame 30s
    const offCanvas = document.createElement('canvas');
    offCanvas.width = width;
    offCanvas.height = height;
    const offCtx = offCanvas.getContext('2d');

    offCtx.fillStyle = '#FFFFFF';
    offCtx.font = '900 76px "Space Mono", monospace';
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillText('AI  THAT', width / 2, height / 2 - 45);
    offCtx.fillText('SHIPS', width / 2, height / 2 + 45);

    const imgData = offCtx.getImageData(0, 0, width, height);
    const data = imgData.data;

    const blockSize = 9;
    const gap = 3;
    const particles = [];

    for (let y = 0; y < height; y += blockSize + gap) {
      for (let x = 0; x < width; x += blockSize + gap) {
        const index = (y * width + x) * 4;
        if (data[index + 3] > 128) {
          particles.push({
            x,
            y,
            origX: x,
            origY: y,
            vx: 0,
            vy: 0,
            broken: false,
            color: Math.random() < 0.12 ? '#F04B36' : '#FFFFFF',
            size: blockSize,
          });
        }
      }
    }

    setActiveBricks(particles.length);

    // Ball for the breakout mini-physics
    let ball = {
      x: width / 2,
      y: height - 40,
      vx: 3.5,
      vy: -3.5,
      radius: 5,
      active: true
    };

    let paddleX = width / 2 - 50;
    const paddleWidth = 100;
    const paddleHeight = 8;

    let mouseX = width / 2;
    let animId;
    let lastReportedBricks = particles.length;

    const updatePaddleFromClientX = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = width / rect.width;
      const x = (clientX - rect.left) * scaleX;
      paddleX = Math.max(10, Math.min(width - paddleWidth - 10, x - paddleWidth / 2));
      mouseX = x;
    };

    const handleMouseMove = (e) => updatePaddleFromClientX(e.clientX);

    const handleTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      updatePaddleFromClientX(e.touches[0].clientX);
    };

    const keys = { left: false, right: false };

    const handleKeyDown = (e) => {
      const playSection = canvas.closest('#play');
      const isActive =
        document.activeElement === canvas ||
        (playSection && playSection.contains(document.activeElement));
      if (!isActive) return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        keys.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        keys.right = true;
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keys.right = false;
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchstart', handleTouchMove, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      if (keys.left) {
        paddleX = Math.max(10, paddleX - 9);
      }
      if (keys.right) {
        paddleX = Math.min(width - paddleWidth - 10, paddleX + 9);
      }

      // Draw subtle grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }

      // Update and draw ball
      if (ball.active) {
        ball.x += ball.vx;
        ball.y += ball.vy;

        // Wall collisions
        if (ball.x <= ball.radius || ball.x >= width - ball.radius) {
          ball.vx *= -1;
        }
        if (ball.y <= ball.radius) {
          ball.vy *= -1;
        }

        // Paddle collision
        if (
          ball.y + ball.radius >= height - 20 - paddleHeight &&
          ball.y - ball.radius <= height - 20 &&
          ball.x >= paddleX &&
          ball.x <= paddleX + paddleWidth
        ) {
          ball.vy = -Math.abs(ball.vy);
          // Angle modifier
          const hitOffset = (ball.x - (paddleX + paddleWidth / 2)) / (paddleWidth / 2);
          ball.vx = hitOffset * 5;
        }

        // Bottom boundary reset
        if (ball.y > height + 20) {
          ball.x = width / 2;
          ball.y = height - 40;
          ball.vy = -3.5;
          ball.vx = (Math.random() - 0.5) * 6;
        }

        // Draw ball
        ctx.fillStyle = '#F04B36';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw red paddle (matching video frame 00:33)
      ctx.fillStyle = '#F04B36';
      ctx.fillRect(paddleX, height - 20, paddleWidth, paddleHeight);

      let unbroken = 0;

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!p.broken) {
          unbroken++;

          // Collision with ball
          const distToBall = Math.hypot(ball.x - (p.x + p.size / 2), ball.y - (p.y + p.size / 2));
          if (distToBall < ball.radius + p.size) {
            p.broken = true;
            p.vx = ball.vx * 0.8 + (Math.random() - 0.5) * 4;
            p.vy = ball.vy * 0.8 + (Math.random() - 0.5) * 4;
            ball.vy *= -1;
          }

          // Collision with cursor sweep
          const distToMouse = Math.hypot(mouseX - (p.x + p.size / 2), (height - 30) - (p.y + p.size / 2));
          if (distToMouse < 45) {
            p.broken = true;
            p.vx = (Math.random() - 0.5) * 8;
            p.vy = (Math.random() - 0.5) * 6 - 2;
          }
        }

        if (p.broken) {
          p.vy += 0.22; // gravity
          p.x += p.vx;
          p.y += p.vy;

          // Bounce off floor
          if (p.y > height - p.size) {
            p.y = height - p.size;
            p.vy *= -0.5;
            p.vx *= 0.8;
          }
        }

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (unbroken !== lastReportedBricks) {
        lastReportedBricks = unbroken;
        setActiveBricks(unbroken);
      }
      animId = requestAnimationFrame(animate);
    };

    animate();

    window.__resetBreakout = () => {
      for (const p of particles) {
        p.x = p.origX;
        p.y = p.origY;
        p.vx = 0;
        p.vy = 0;
        p.broken = false;
      }
      ball.x = width / 2;
      ball.y = height - 40;
      ball.vy = -3.5;
      ball.vx = 3.5;
      lastReportedBricks = particles.length;
      setActiveBricks(particles.length);
    };

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchstart', handleTouchMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      delete window.__resetBreakout;
    };
  }, []);

  return (
    <section id="play" className="relative py-24 sm:py-28 border-b border-white/[0.08] bg-[#070707] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-white/10 rounded-full font-mono text-[11px] text-[#858585] tracking-[0.2em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36] animate-pulse motion-reduce:animate-none" aria-hidden="true" />
            <span>02 / INTERACTIVE LAB</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F5F5] uppercase">
            BREAK IT IF YOU CAN.
          </h2>

          <p className="font-mono text-xs text-[#858585] tracking-[0.2em] uppercase max-w-xl mx-auto">
            TAKE A BREAK. TEST YOUR REFLEXES.
          </p>
        </div>

        {/* Physics Box Frame matching existing interactive design */}
        <div className="relative w-full max-w-5xl mx-auto bg-[#0a0a0a] border border-white/15 rounded-2xl p-4 sm:p-8 shadow-2xl overflow-hidden">
          {/* Top Bar inside Box */}
          <div className="w-full flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#858585] pb-4 mb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-[#858585] font-semibold tracking-wider text-[11px] sm:text-xs">
                DESTRUCTIBLE BITMAP MATRIX &bull; BRICKS: {activeBricks}
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-[11px] text-[#858585]">BALLS: 1 / 1</span>
              <button
                type="button"
                onClick={() => window.__resetBreakout && window.__resetBreakout()}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-black border border-white/15 hover:border-[#F04B36] text-[11px] text-[#F5F5F5] uppercase tracking-wider rounded transition-colors focus-visible:outline-2 focus-visible:outline-[#F04B36] focus-visible:outline-offset-2"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>RESET</span>
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div className="w-full flex justify-center py-2">
            <canvas
              ref={canvasRef}
              tabIndex={0}
              aria-label="Break It If You Can breakout game canvas. Move pointer, swipe on touch devices, or focus canvas and press left and right arrow keys to steer paddle."
              className="cursor-crosshair w-full h-auto touch-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F04B36] rounded"
              style={{ maxWidth: '900px', aspectRatio: '900/360' }}
            />
          </div>

          {/* Bottom Bar Info */}
          <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#858585] uppercase tracking-widest">
            <span>&bull; MOUSE, TOUCH OR ARROW KEYS</span>
            <span className="text-[#F04B36] font-mono tracking-widest">[ CLICK OR MOVE TO PLAY ]</span>
          </div>
        </div>
      </div>
    </section>
  );
}
