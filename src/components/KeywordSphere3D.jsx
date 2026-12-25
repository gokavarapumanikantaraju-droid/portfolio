import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../lib/themeContext';

const SKILL_KEYWORDS = [
  'Quantum', 'VLSI Design', 'Embedded Systems', 'Verilog', 'Python', 
  'C Programming', 'AWS Cloud', 'IoT Sensors', 'NAND Gates', 'FPGA', 
  'RTOS Programming', 'React', 'Embedded C', 'AQVH 2025', 'ECE', 
  'Circuit Design', 'Microcontrollers', 'Java', 'Full Stack', 'PCB Design'
];

/**
 * A beautiful, zero-dependency 3D keyword cloud sphere.
 * Renders tag nodes distributed on a 3D sphere using a Fibonacci spiral.
 * The sphere rotates automatically and reacts to mouse proximity.
 */
export default function KeywordSphere3D({ size = 300 }) {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    // Handle high DPI screens
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const R = size * 0.38; // Radius of sphere

    // Initialize 3D points on sphere (Fibonacci Sphere algorithm)
    const N = SKILL_KEYWORDS.length;
    let items = [];

    for (let i = 0; i < N; i++) {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / N);
      const theta = Math.PI * (1 + 5 ** 0.5) * k;

      items.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        text: SKILL_KEYWORDS[i],
        // Random assign category color for visual richness
        colorIndex: i % 3
      });
    }

    // Rotations variables
    let yawSpeed = 0.004; // default auto rotation horizontal
    let pitchSpeed = 0.002; // default auto rotation vertical

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      // Map mouse coordinates relative to center to rotation speeds
      yawSpeed = (mx - cx) * 0.00008;
      pitchSpeed = -(my - cy) * 0.00008;
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Smoothly return to default rotation speed when not hovered
      if (!isHovered) {
        yawSpeed = yawSpeed * 0.98 + 0.004 * 0.02;
        pitchSpeed = pitchSpeed * 0.98 + 0.002 * 0.02;
      }

      // Rotate all items
      items.forEach((item) => {
        // Rotate around Y axis (Yaw)
        const x1 = item.x * Math.cos(yawSpeed) - item.z * Math.sin(yawSpeed);
        const z1 = item.x * Math.sin(yawSpeed) + item.z * Math.cos(yawSpeed);

        // Rotate around X axis (Pitch)
        const y1 = item.y * Math.cos(pitchSpeed) - z1 * Math.sin(pitchSpeed);
        const z2 = item.y * Math.sin(pitchSpeed) + z1 * Math.cos(pitchSpeed);

        item.x = x1;
        item.y = y1;
        item.z = z2;
      });

      // Z-Order Sorting (Back-to-Front depth)
      // High Z values are further away, draw them first.
      const sorted = [...items].sort((a, b) => b.z - a.z);

      // Draw faint connections between nearby tags in 3D
      ctx.strokeStyle = isDark ? 'rgba(96, 165, 250, 0.04)' : 'rgba(37, 99, 235, 0.03)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < sorted.length; i++) {
        for (let j = i + 1; j < sorted.length; j++) {
          const dx = sorted[i].x - sorted[j].x;
          const dy = sorted[i].y - sorted[j].y;
          const dz = sorted[i].z - sorted[j].z;
          const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
          // If close in 3D space, connect them
          if (dist < 0.65) {
            const sx1 = cx + sorted[i].x * R;
            const sy1 = cy + sorted[i].y * R;
            const sx2 = cx + sorted[j].x * R;
            const sy2 = cy + sorted[j].y * R;
            ctx.beginPath();
            ctx.moveTo(sx1, sy1);
            ctx.lineTo(sx2, sy2);
            ctx.stroke();
          }
        }
      }

      // Draw tags
      sorted.forEach((item) => {
        const screenX = cx + item.x * R;
        const screenY = cy + item.y * R;

        // Depth values range from -1 (closest) to 1 (furthest)
        // Normalize depth parameter d to [0, 1] range: 0 is closest, 1 is furthest
        const d = (item.z + 1) / 2;

        // Size scaling: closer is bigger (13px), further is smaller (8.5px)
        const fontSize = 14 - d * 5.5;
        
        // Opacity scaling: closer is brighter, further is dimmer
        const opacity = 1.0 - d * 0.75;

        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Select colors based on category and depth
        let color;
        if (isDark) {
          if (item.colorIndex === 0) {
            color = `rgba(96, 165, 250, ${opacity})`; // Blue
          } else if (item.colorIndex === 1) {
            color = `rgba(244, 114, 182, ${opacity})`; // Pink
          } else {
            color = `rgba(45, 212, 191, ${opacity})`; // Teal
          }
        } else {
          if (item.colorIndex === 0) {
            color = `rgba(29, 78, 216, ${opacity})`; // Deep Blue
          } else if (item.colorIndex === 1) {
            color = `rgba(190, 24, 93, ${opacity})`; // Dark Pink
          } else {
            color = `rgba(15, 118, 110, ${opacity})`; // Dark Teal
          }
        }

        ctx.fillStyle = color;

        // Draw ambient glow shadow for extremely close elements (d < 0.25)
        if (d < 0.25 && isDark) {
          ctx.shadowColor = item.colorIndex === 0 ? '#3b82f6' : item.colorIndex === 1 ? '#ec4899' : '#14b8a6';
          ctx.shadowBlur = 6;
        }

        ctx.fillText(item.text, screenX, screenY);
        ctx.shadowBlur = 0; // reset
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [size, isDark, isHovered]);

  return (
    <div className="flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="block transition-all duration-500 rounded-full"
        style={{ width: `${size}px`, height: `${size}px` }}
      />
    </div>
  );
}
