import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number; // Center starting coordinate in percentage
  y: number; // Center starting coordinate in percentage
  tx: number; // Horizontal drift target
  ty: number; // Vertical drift target
  rotation: number;
  scale: number;
  color: string;
  delay: number;
  duration: number;
  shape: 'circle' | 'rect' | 'triangle';
}

const PALETTE = [
  '#d4af37', // Gold Accent
  '#aa7c11', // Dark sovereign gold
  '#f3e5ab', // Vanilla/Champagne
  '#e5e7eb', // Silver
  '#1c1917', // Charcoal Accent
  '#ffffff', // White
];

export default function Confetti() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generated: Particle[] = Array.from({ length: 70 }).map((_, i) => {
      // Radiate in a full 360 degree circle
      const angle = Math.random() * 2 * Math.PI;
      // High-end velocity distribution
      const velocity = Math.random() * 160 + 60; // radius of travel
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity - Math.random() * 30; // slight upward bias for floatiness

      const shapes: ('circle' | 'rect' | 'triangle')[] = ['circle', 'rect', 'triangle'];

      return {
        id: i,
        x: 50, // Start precisely at horizontal center
        y: 35, // Start near the green CheckCircle icon area (35% down)
        tx,
        ty,
        rotation: Math.random() * 720 - 360,
        scale: Math.random() * 0.7 + 0.3,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        delay: Math.random() * 0.15,
        duration: Math.random() * 1.8 + 1.2,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      };
    });
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {particles.map((p) => {
        let borderRadius = '0px';
        let clipPath = '';

        if (p.shape === 'circle') {
          borderRadius = '50%';
        } else if (p.shape === 'triangle') {
          clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
        }

        return (
          <motion.div
            key={p.id}
            initial={{ 
              opacity: 1, 
              scale: 0, 
              x: `${p.x}%`, 
              y: `${p.y}%`,
              rotate: 0 
            }}
            animate={{
              opacity: [1, 1, 0.7, 0],
              scale: [0, p.scale, p.scale, 0],
              x: [`${p.x}%`, `calc(${p.x}% + ${p.tx}px)`],
              y: [`${p.y}%`, `calc(${p.y}% + ${p.ty}px)`],
              rotate: p.rotation,
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.1, 0.8, 0.25, 1], // Luxury deceleration curve
            }}
            style={{
              position: 'absolute',
              width: p.shape === 'rect' ? '12px' : '9px',
              height: '9px',
              backgroundColor: p.color,
              borderRadius,
              clipPath,
              transform: 'translate(-50%, -50%)', // Center align origin
            }}
          />
        );
      })}
    </div>
  );
}
