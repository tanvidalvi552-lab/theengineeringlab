import { useEffect, useRef } from 'react';

export default function HoloGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let rotationY = 0;
    const rotationSpeed = 0.003;
    const tiltX = 0.35; // Slight angle tilt for gorgeous view

    // 3D Sphere point definition
    // Generate a fixed set of longitude/latitude grid points to rotate
    const spherePoints: Array<{ x: number; y: number; z: number }> = [];
    const bands = 12; // latitude bands
    const segments = 16; // longitude segments
    const radius = 105;

    for (let lat = 1; lat < bands; lat++) {
      const theta = (lat * Math.PI) / bands;
      const sinTheta = Math.sin(theta);
      const cosTheta = Math.cos(theta);

      for (let lon = 0; lon <= segments; lon++) {
        const phi = (lon * 2 * Math.PI) / segments;
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);

        spherePoints.push({
          x: radius * cosPhi * sinTheta,
          y: radius * cosTheta,
          z: radius * sinPhi * sinTheta,
        });
      }
    }

    // Interactive custom orbit paths for satellites representing projects
    const orbits = [
      { radius: 135, speed: 0.008, color: 'rgba(34, 211, 238, 0.4)', tiltZ: 0.2 },
      { radius: 120, speed: -0.005, color: 'rgba(124, 58, 237, 0.45)', tiltZ: -0.4 },
    ];

    const satellites = orbits.map((o) => ({
      ...o,
      angle: Math.random() * Math.PI * 2,
    }));

    // Particle circuits flowing outward/inward (engineering schematic look)
    const circuitPoints: Array<{ x: number; y: number; z: number }> = [];
    for (let i = 0; i < 6; i++) {
      const theta = Math.random() * Math.PI * 2;
      circuitPoints.push({
        x: radius * Math.cos(theta),
        y: (Math.random() - 0.5) * radius * 1.5,
        z: radius * Math.sin(theta),
      });
    }

    // Handles container scaling using ResizeObserver
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      canvas.width = width || 450;
      canvas.height = height || 450;
    });

    resizeObserver.observe(container);

    // 3D Rotation helper functions
    const rotateY = (point: { x: number; y: number; z: number }, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: point.x * cos - point.z * sin,
        y: point.y,
        z: point.x * sin + point.z * cos,
      };
    };

    const rotateX = (point: { x: number; y: number; z: number }, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: point.x,
        y: point.y * cos - point.z * sin,
        z: point.y * sin + point.z * cos,
      };
    };

    const rotateZ = (point: { x: number; y: number; z: number }, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: point.x * cos - point.y * sin,
        y: point.x * sin + point.y * cos,
        z: point.z,
      };
    };

    // Main render loop
    const render = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2 - 20;

      rotationY += rotationSpeed;

      // 1. Draw glowing background grid dots/emitter rings at the base
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.15)';
      ctx.lineWidth = 1;
      
      // Ring platform underneath the globe
      for (let i = 1; i <= 3; i++) {
        const hRadiusX = 140 - i * 20;
        const hRadiusY = 35 - i * 5;
        const posY = cy + radius + 30;
        ctx.beginPath();
        ctx.ellipse(cx, posY, hRadiusX, hRadiusY, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${0.03 * (4 - i)})`;
        ctx.fill();
        ctx.stroke();
      }

      // Base beam up
      const gradient = ctx.createLinearGradient(cx, cy - 50, cx, cy + radius + 25);
      gradient.addColorStop(0, 'rgba(79, 140, 255, 0)');
      gradient.addColorStop(1, 'rgba(124, 58, 237, 0.15)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(cx, cy + radius + 30, 80, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2. Project and render Sphere wireframe points
      const projected: Array<{ x: number; y: number; z: number; sx: number; sy: number }> = [];

      spherePoints.forEach((pt) => {
        // Rotate first on Y (globe rotation)
        let rot = rotateY(pt, rotationY);
        // Tilted representation around X-axis
        rot = rotateX(rot, tiltX);

        // Simple perspective scaling
        const distance = 300;
        const scale = distance / (distance + rot.z);
        const sx = cx + rot.x * scale;
        const sy = cy + rot.y * scale;

        projected.push({ ...rot, sx, sy });
      });

      // Render dots for grid intersections
      projected.forEach((p) => {
        // Opacity based on depth (z) to simulate front vs back sphere projection
        const depthAlpha = Math.max(0.08, (p.z + radius) / (2 * radius));
        ctx.fillStyle = `rgba(79, 140, 255, ${depthAlpha * 0.4})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 1.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw latitude lines
      ctx.lineWidth = 0.5;
      for (let lat = 1; lat < bands; lat++) {
        ctx.beginPath();
        const startIdx = (lat - 1) * (segments + 1);
        for (let lon = 0; lon <= segments; lon++) {
          const p = projected[startIdx + lon];
          if (p) {
            const depthAlpha = Math.max(0.05, (p.z + radius) / (2 * radius));
            ctx.strokeStyle = `rgba(79, 140, 255, ${depthAlpha * 0.15})`;
            if (lon === 0) {
              ctx.moveTo(p.sx, p.sy);
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          }
        }
        ctx.stroke();
      }

      // Draw longitude lines
      for (let lon = 0; lon <= segments; lon++) {
        ctx.beginPath();
        for (let lat = 1; lat < bands; lat++) {
          const idx = (lat - 1) * (segments + 1) + lon;
          const p = projected[idx];
          if (p) {
            const depthAlpha = Math.max(0.05, (p.z + radius) / (2 * radius));
            ctx.strokeStyle = `rgba(79, 140, 255, ${depthAlpha * 0.15})`;
            if (lat === 1) {
              ctx.moveTo(p.sx, p.sy);
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          }
        }
        ctx.stroke();
      }

      // 3. Draw satellites / project orbits
      satellites.forEach((sat) => {
        sat.angle += sat.speed;
        
        // Compute raw satellite pos in 3D
        const rawPt = {
          x: sat.radius * Math.cos(sat.angle),
          y: 0,
          z: sat.radius * Math.sin(sat.angle),
        };

        // Rotate raw point according to tiltX and orbit tiltZ
        let rot = rotateZ(rawPt, sat.tiltZ);
        rot = rotateY(rot, rotationY * 0.5); // orbital slow orbit offset
        rot = rotateX(rot, tiltX);

        const distance = 300;
        const scale = distance / (distance + rot.z);
        const sx = cx + rot.x * scale;
        const sy = cy + rot.y * scale;

        // Draw orbit paths
        ctx.beginPath();
        ctx.ellipse(cx, cy, sat.radius * scale, sat.radius * scale * Math.sin(tiltX), sat.tiltZ, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.05)';
        ctx.stroke();

        // Draw active connecting wireframe nodes (Circuit Look)
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = 'rgba(79, 140, 255, 0.08)';
        ctx.stroke();

        // Draw glowing Satellite point
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fillStyle = sat.color;
        ctx.shadowColor = sat.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0; // reset

        // Draw outer glow ring around satellite
        ctx.beginPath();
        ctx.arc(sx, sy, 8, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 211, 238, 0.2)`;
        ctx.stroke();
      });

      // 4. Draw Circuit nodes connections
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.15)';
      ctx.fillStyle = 'rgba(34, 211, 238, 0.6)';

      const rotCircuitPts = circuitPoints.map((pt) => {
        let rot = rotateY(pt, rotationY * 0.8);
        rot = rotateX(rot, tiltX);
        const scale = 300 / (300 + rot.z);
        return {
          sx: cx + rot.x * scale,
          sy: cy + rot.y * scale,
          z: rot.z,
        };
      });

      // Connect circuit points to form constellations/circuits
      ctx.beginPath();
      for (let i = 0; i < rotCircuitPts.length; i++) {
        const pt = rotCircuitPts[i];
        if (i === 0) ctx.moveTo(pt.sx, pt.sy);
        else ctx.lineTo(pt.sx, pt.sy);
      }
      ctx.stroke();

      // Draw little glowing chips/rectangles on circuit vertices
      rotCircuitPts.forEach((pt) => {
        ctx.fillRect(pt.sx - 2, pt.sy - 2, 4, 4);
      });

      // 5. HUD Callout Lines & Labels
      // Based in India Callout
      const marker1 = projected[Math.floor(projected.length * 0.28)];
      if (marker1) {
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.4)';
        ctx.lineWidth = 1;
        
        ctx.beginPath();
        ctx.arc(marker1.sx, marker1.sy, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#22d3ee';
        ctx.fill();

        // Draw leader line (diagonal then flat)
        const textX = marker1.sx - 120;
        const textY = marker1.sy - 40;
        ctx.beginPath();
        ctx.moveTo(marker1.sx, marker1.sy);
        ctx.lineTo(marker1.sx - 30, marker1.sy - 40);
        ctx.lineTo(textX, textY);
        ctx.stroke();

        // Draw label text background
        ctx.fillStyle = 'rgba(6, 8, 22, 0.8)';
        ctx.fillRect(textX - 8, textY - 14, 100, 22);
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.2)';
        ctx.strokeRect(textX - 8, textY - 14, 100, 22);

        ctx.fillStyle = '#22d3ee';
        ctx.font = '700 8px "Space Grotesk"';
        ctx.fillText('BASED IN INDIA', textX, textY);
      }

      // Working Globally Callout
      const marker2 = projected[Math.floor(projected.length * 0.72)];
      if (marker2) {
        ctx.strokeStyle = 'rgba(124, 58, 237, 0.4)';
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.arc(marker2.sx, marker2.sy, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#7c3aed';
        ctx.fill();

        // Draw leader line
        const textX = marker2.sx + 40;
        const textY = marker2.sy + 40;
        ctx.beginPath();
        ctx.moveTo(marker2.sx, marker2.sy);
        ctx.lineTo(marker2.sx + 20, marker2.sy + 40);
        ctx.lineTo(textX + 90, textY);
        ctx.stroke();

        // Label background
        ctx.fillStyle = 'rgba(6, 8, 22, 0.8)';
        ctx.fillRect(textX, textY - 14, 110, 22);
        ctx.strokeStyle = 'rgba(124, 58, 237, 0.2)';
        ctx.strokeRect(textX, textY - 14, 110, 22);

        ctx.fillStyle = '#c084fc';
        ctx.font = '700 8px "Space Grotesk"';
        ctx.fillText('WORKING GLOBALLY', textX + 8, textY);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[380px] sm:h-[450px] flex items-center justify-center">
      {/* Absolute centerpiece glow underglobe */}
      <div className="absolute top-[40%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[180px] h-[180px] bg-primary/5 rounded-full filter blur-2xl pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[90px] h-[90px] bg-secondary/10 rounded-full filter blur-xl pointer-events-none" />
      
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
}
