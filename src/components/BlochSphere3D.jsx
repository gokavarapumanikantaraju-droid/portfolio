import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../lib/themeContext';

/**
 * A highly interactive, custom 3D Bloch Sphere simulator.
 * Uses vanilla canvas and 3D orthographic projections.
 * Supports mouse click-and-drag and mobile touch-dragging to rotate the sphere.
 */
export default function BlochSphere3D() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [yaw, setYaw] = useState(0.5); // Rotation around Y axis
  const [pitch, setPitch] = useState(0.3); // Rotation around X axis
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const autoRotate = useRef(true);
  const timeRef = useRef(0);

  // Math coordinates and vectors setup
  const R = 85; // Sphere Radius

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    // Handle high DPI screens
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const cx = rect.width / 2;
    const cy = rect.height / 2;

    const draw = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);

      if (autoRotate.current && !isDragging) {
        setYaw(y => y + 0.003);
        timeRef.current += 0.015;
      } else {
        timeRef.current += 0.01;
      }

      const t = timeRef.current;

      // Project 3D to 2D function
      const project = (x, y, z) => {
        // Rotate around Y axis (Yaw)
        const x1 = x * Math.cos(yaw) - z * Math.sin(yaw);
        const z1 = x * Math.sin(yaw) + z * Math.cos(yaw);

        // Rotate around X axis (Pitch)
        const y1 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
        const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);

        return {
          x: cx + x1,
          y: cy + y1,
          z: z2 // Keep depth for Z-ordering or opacity
        };
      };

      // Define Colors based on Theme
      const gridColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.04)';
      const wireColor = isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.1)';
      const mainAxesColor = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(15, 23, 42, 0.2)';
      const textColor = isDark ? '#94a3b8' : '#475569';

      // 1. Draw outer boundary circle
      ctx.strokeStyle = wireColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // 2. Draw Sphere Glass Shading / Radial Gradient
      const grad = ctx.createRadialGradient(cx - R/3, cy - R/3, R/10, cx, cy, R);
      grad.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.06)' : 'rgba(59, 130, 246, 0.02)');
      grad.addColorStop(0.5, isDark ? 'rgba(139, 92, 246, 0.03)' : 'rgba(139, 92, 246, 0.01)');
      grad.addColorStop(1, isDark ? 'rgba(236, 72, 153, 0.08)' : 'rgba(236, 72, 153, 0.03)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // 3. Draw Equator Wireframe (XZ Plane, y = 0)
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const theta = (i / 64) * Math.PI * 2;
        const pt = project(R * Math.cos(theta), 0, R * Math.sin(theta));
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // 4. Draw Meridians (XY Plane and YZ Plane)
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const theta = (i / 64) * Math.PI * 2;
        const pt = project(R * Math.cos(theta), R * Math.sin(theta), 0);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const theta = (i / 64) * Math.PI * 2;
        const pt = project(0, R * Math.cos(theta), R * Math.sin(theta));
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // 5. Draw Coordinate Axes
      const drawAxis = (start, end, label, labelOffset = 15) => {
        const pStart = project(start.x, start.y, start.z);
        const pEnd = project(end.x, end.y, end.z);

        ctx.strokeStyle = mainAxesColor;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(pStart.x, pStart.y);
        ctx.lineTo(pEnd.x, pEnd.y);
        ctx.stroke();
        ctx.setLineDash([]); // Reset line dash

        // Draw axis Label
        ctx.fillStyle = textColor;
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Calculate label position slightly past end of axis
        const dx = pEnd.x - pStart.x;
        const dy = pEnd.y - pStart.y;
        const len = Math.sqrt(dx * dx + dy * dy);
        if (len > 0) {
          const lx = pEnd.x + (dx / len) * labelOffset;
          const ly = pEnd.y + (dy / len) * labelOffset;
          ctx.fillText(label, lx, ly);
        }
      };

      // X-Axis (States |+> to |->)
      drawAxis({ x: -R, y: 0, z: 0 }, { x: R, y: 0, z: 0 }, '+X');
      // Y-Axis (States |i> to |-i>)
      drawAxis({ x: 0, y: 0, z: -R }, { x: 0, y: 0, z: R }, '+Y');
      // Z-Axis (States |0> to |1>)
      drawAxis({ x: 0, y: R, z: 0 }, { x: 0, y: -R, z: 0 }, '+Z'); // Remember Canvas y is inverted, so negative y is UP.

      // 6. Draw State labels at the poles
      const pZero = project(0, -R, 0); // |0> (top)
      const pOne = project(0, R, 0);   // |1> (bottom)
      const pPlus = project(R, 0, 0);  // |+> (right)
      const pMinus = project(-R, 0, 0); // |-> (left)
      const pI = project(0, 0, R);     // |i> (front)
      const pMinusI = project(0, 0, -R); // |-i> (back)

      ctx.font = 'bold 11px monospace';
      ctx.fillStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.fillText('|0⟩', pZero.x, pZero.y - 12);
      ctx.fillStyle = isDark ? '#ec4899' : '#db2777';
      ctx.fillText('|1⟩', pOne.x, pOne.y + 12);

      ctx.fillStyle = isDark ? '#a78bfa' : '#7c3aed';
      ctx.fillText('|+⟩', pPlus.x + 14, pPlus.y);
      ctx.fillText('|−⟩', pMinus.x - 14, pMinus.y);

      // 7. Calculate Qubit State Vectors
      // Qubit A (Blue): Oscillates smoothly
      const thetaA = 0.9 + Math.sin(t * 0.7) * 0.4;
      const phiA = t * 0.5;
      const vecA_3D = {
        x: R * Math.sin(thetaA) * Math.cos(phiA),
        y: -R * Math.cos(thetaA), // -Y is Up
        z: R * Math.sin(thetaA) * Math.sin(phiA)
      };

      // Qubit B (Pink): Opposing rotation
      const thetaB = 1.8 + Math.cos(t * 0.5) * 0.5;
      const phiB = -t * 0.4;
      const vecB_3D = {
        x: R * Math.sin(thetaB) * Math.cos(phiB),
        y: -R * Math.cos(thetaB), // -Y is Up
        z: R * Math.sin(thetaB) * Math.sin(phiB)
      };

      // Project State Vectors to 2D screen coordinates
      const pVecA = project(vecA_3D.x, vecA_3D.y, vecA_3D.z);
      const pVecB = project(vecB_3D.x, vecB_3D.y, vecB_3D.z);

      // Draw Projection helper lines to equator/axes for Qubit A
      const drawProjectionLines = (pt3D, color) => {
        // Projection on equator (y=0)
        const pEquator3D = { x: pt3D.x, y: 0, z: pt3D.z };
        const pEquator = project(pEquator3D.x, pEquator3D.y, pEquator3D.z);
        const pCenter = { x: cx, y: cy };

        ctx.strokeStyle = color;
        ctx.lineWidth = 0.75;
        ctx.setLineDash([2, 2]);

        // Draw line from tip to XZ plane (equator)
        const pTip = project(pt3D.x, pt3D.y, pt3D.z);
        ctx.beginPath();
        ctx.moveTo(pTip.x, pTip.y);
        ctx.lineTo(pEquator.x, pEquator.y);
        ctx.stroke();

        // Draw line from center to equator projection
        ctx.beginPath();
        ctx.moveTo(pCenter.x, pCenter.y);
        ctx.lineTo(pEquator.x, pEquator.y);
        ctx.stroke();

        ctx.setLineDash([]);
      };

      drawProjectionLines(vecA_3D, 'rgba(59, 130, 246, 0.4)');
      drawProjectionLines(vecB_3D, 'rgba(236, 72, 153, 0.3)');

      // Draw Vector Lines
      const drawVector = (pTip, color, glowColor) => {
        // Line
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pTip.x, pTip.y);
        ctx.stroke();

        // Arrow head / sphere tip with glowing shadow
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 10;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pTip.x, pTip.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow
      };

      drawVector(pVecA, '#3b82f6', 'rgba(59, 130, 246, 0.8)'); // Cyan/Blue Vector
      drawVector(pVecB, '#ec4899', 'rgba(236, 72, 153, 0.8)'); // Pink Vector

      // Draw a subtle particle glow inside core
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.15)' : 'rgba(59, 130, 246, 0.08)';
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();

      // Draw dynamic state labels
      ctx.fillStyle = textColor;
      ctx.font = '9px monospace';
      ctx.textAlign = 'left';
      
      // Calculate amplitude percentages
      const prob0_A = Math.cos(thetaA / 2) ** 2;
      const prob1_A = Math.sin(thetaA / 2) ** 2;
      ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.fillText(`|ψ_A⟩: ${Math.sqrt(prob0_A).toFixed(2)}|0⟩ + ${Math.sqrt(prob1_A).toFixed(2)}e^(iφ)|1⟩`, 10, rect.height - 25);

      const prob0_B = Math.cos(thetaB / 2) ** 2;
      const prob1_B = Math.sin(thetaB / 2) ** 2;
      ctx.fillStyle = isDark ? '#f9a8d4' : '#be185d';
      ctx.fillText(`|ψ_B⟩: ${Math.sqrt(prob0_B).toFixed(2)}|0⟩ + ${Math.sqrt(prob1_B).toFixed(2)}e^(iφ)|1⟩`, 10, rect.height - 12);

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [yaw, pitch, isDark]);

  // Drag interaction handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    autoRotate.current = false;
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    // Scale down movement speed
    setYaw(y => y + dx * 0.008);
    setPitch(p => Math.max(-Math.PI/2 + 0.05, Math.min(Math.PI/2 - 0.05, p - dy * 0.008)));

    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
    // Restart auto-rotation after 4 seconds of inactivity
    setTimeout(() => {
      if (!isDragging) {
        autoRotate.current = true;
      }
    }, 4000);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    setIsDragging(true);
    autoRotate.current = false;
    dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - dragStart.current.x;
    const dy = e.touches[0].clientY - dragStart.current.y;

    setYaw(y => y + dx * 0.008);
    setPitch(p => Math.max(-Math.PI/2 + 0.05, Math.min(Math.PI/2 - 0.05, p - dy * 0.008)));

    dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  return (
    <div className="relative flex flex-col items-center select-none cursor-grab active:cursor-grabbing">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUpOrLeave}
        className="w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-slate-50/50 dark:bg-slate-900/30 backdrop-blur-[2px] transition-all duration-300 border border-slate-200/50 dark:border-slate-800/40"
      />
      <div className="absolute top-2 right-2 flex gap-1.5 items-center bg-white/60 dark:bg-slate-950/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-slate-200/50 dark:border-slate-800/50">
        <span className={`w-1.5 h-1.5 rounded-full bg-green-500 ${isDragging ? '' : 'animate-ping'}`} />
        <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400">DRAG ROTATE</span>
      </div>
    </div>
  );
}
