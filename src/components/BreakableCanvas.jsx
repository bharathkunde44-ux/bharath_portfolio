import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

export default function BreakableCanvas() {
  const canvasRef = useRef(null);
  const [brokenCount, setBrokenCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = 850;
    const height = 260;
    canvas.width = width;
    canvas.height = height;

    // Create offscreen canvas to render text "AI THAT SHIPS"
    const offCanvas = document.createElement('canvas');
    offCanvas.width = width;
    offCanvas.height = height;
    const offCtx = offCanvas.getContext('2d');

    offCtx.fillStyle = '#FFFFFF';
    offCtx.font = 'bold 84px monospace';
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillText('AI THAT SHIPS', width / 2, height / 2);

    const imgData = offCtx.getImageData(0, 0, width, height);
    const data = imgData.data;

    const blockSize = 9;
    const gap = 3;
    const particles = [];

    for (let y = 0; y < height; y += blockSize + gap) {
      for (let x = 0; x < width; x += blockSize + gap) {
        const index = (y * width + x) * 4;
        const alpha = data[index + 3];

        if (alpha > 128) {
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

    let mouseX = -1000;
    let mouseY = -1000;
    let animId;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * width;
      mouseY = ((e.clientY - rect.top) / rect.height) * height;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render red paddle follower at bottom (as seen in video)
      if (mouseX > 0) {
        ctx.fillStyle = '#F04B36';
        ctx.fillRect(Math.max(10, Math.min(width - 90, mouseX - 45)), height - 16, 90, 8);
      }

      let count = 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!p.broken) {
          const dx = mouseX - (p.x + p.size / 2);
          const dy = mouseY - (p.y + p.size / 2);
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 42) {
            p.broken = true;
            p.vx = (Math.random() - 0.5) * 8 - (dx / dist) * 4;
            p.vy = (Math.random() - 0.5) * 6 - (dy / dist) * 4;
          }
        }

        if (p.broken) {
          count++;
          p.vy += 0.28; // gravity
          p.x += p.vx;
          p.y += p.vy;

          // Bounce off floor or paddle
          if (p.y > height - p.size) {
            p.y = height - p.size;
            p.vy *= -0.55;
            p.vx *= 0.85;
          }
          if (p.x < 0 || p.x > width - p.size) {
            p.vx *= -0.8;
          }
        }

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      setBrokenCount(count);
      animId = requestAnimationFrame(animate);
    };

    animate();

    // Reset function
    window.__resetAiBlocks = () => {
      for (const p of particles) {
        p.x = p.origX;
        p.y = p.origY;
        p.vx = 0;
        p.vy = 0;
        p.broken = false;
      }
      setBrokenCount(0);
    };

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto bg-[#0a0a0a] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col items-center shadow-2xl overflow-hidden">
      {/* Top Banner Bar */}
      <div className="w-full flex items-center justify-between font-mono text-xs text-[#858585] pb-4 mb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F04B36] animate-pulse" />
          <span className="text-[#F5F5F5] font-semibold tracking-widest uppercase">
            BREAK IT IF YOU CAN
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] tracking-wider text-[#858585]">
            BRICKS BROKEN: <span className="text-[#F04B36] font-bold">{brokenCount}</span>
          </span>
          <button
            onClick={() => window.__resetAiBlocks && window.__resetAiBlocks()}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-black border border-white/10 hover:border-[#F04B36] text-[10px] text-[#F5F5F5] uppercase tracking-wider rounded transition-colors"
          >
            <RotateCcw size={11} />
            <span>RESET</span>
          </button>
        </div>
      </div>

      {/* Interactive Pixel Canvas */}
      <div className="w-full overflow-x-auto flex justify-center py-4">
        <canvas
          ref={canvasRef}
          className="cursor-crosshair max-w-full h-auto"
          style={{ width: '100%', maxWidth: '850px', height: 'auto', aspectRatio: '850/260' }}
        />
      </div>

      <p className="font-mono text-[11px] text-[#858585] pt-2 tracking-widest uppercase text-center">
        &bull; HOVER CURSOR OVER PIXEL MATRIX TO SCATTER REAL-TIME BLOCKS &bull;
      </p>
    </div>
  );
}
