import { useEffect, useRef } from 'react';

const BRAIN_REGIONS = [
  { id: 'prefrontal', name: 'קליפת המוח הקדם-מצחית', heb: 'Prefrontal Cortex', x: 0, y: -40, z: 60, color: '#6366f1', role: 'תכנון, קבלת החלטות, ריכוז' },
  { id: 'hippocampus', name: 'היפוקמפוס', heb: 'Hippocampus', x: -30, y: 10, z: -20, color: '#ec4899', role: 'זיכרון לטווח ארוך, ניווט מרחבי' },
  { id: 'parietal', name: 'קליפת המוח הקודקודית', heb: 'Parietal Lobe', x: 0, y: 20, z: 30, color: '#10b981', role: 'עיבוד חושי, מרחב, שפה' },
  { id: 'temporal', name: 'קליפת המוח הרקתית', heb: 'Temporal Lobe', x: 50, y: 0, z: -10, color: '#f59e0b', role: 'שמיעה, זיכרון, זיהוי פנים' },
  { id: 'occipital', name: 'קליפת המוח העורפית', heb: 'Occipital Lobe', x: 0, y: 30, z: -60, color: '#8b5cf6', role: 'ראייה, עיבוד חזותי' },
  { id: 'cerebellum', name: 'המוח הקטן', heb: 'Cerebellum', x: 0, y: 60, z: -50, color: '#3b82f6', role: 'תיאום תנועה, שיווי משקל' },
  { id: 'amygdala', name: 'אמיגדלה', heb: 'Amygdala', x: -20, y: 15, z: -30, color: '#ef4444', role: 'רגשות, פחד, זיכרון רגשי' },
  { id: 'basal-ganglia', name: 'גנגליונים בסיסיים', heb: 'Basal Ganglia', x: 20, y: 40, z: 0, color: '#06b6d4', role: 'תנועה, למידה, הרגלים' },
];

export default function Brain3D({ activeRegions = [], onRegionClick }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rotationRef = useRef({ x: 0.3, y: 0 });
  const targetRotationRef = useRef({ x: 0.3, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    let width, height, centerX, centerY;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      centerX = width / 2;
      centerY = height / 2;
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotationRef.current.y = mouseRef.current.x * 0.5;
      targetRotationRef.current.x = 0.3 + mouseRef.current.y * 0.3;
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    function rotate3D(x, y, z, rx, ry) {
      let ny = y * Math.cos(rx) - z * Math.sin(rx);
      let nz = y * Math.sin(rx) + z * Math.cos(rx);
      let nx = x * Math.cos(ry) + nz * Math.sin(ry);
      nz = -x * Math.sin(ry) + nz * Math.cos(ry);
      return { x: nx, y: ny, z: nz };
    }

    function drawSphere(ctx, x, y, radius, color, glow, opacity = 1) {
      const gradient = ctx.createRadialGradient(x - radius * 0.3, y - radius * 0.3, 0, x, y, radius);
      gradient.addColorStop(0, color + 'ee');
      gradient.addColorStop(0.5, color + 'aa');
      gradient.addColorStop(1, color + '22');

      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      if (glow) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(x, y, radius * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = color + '11';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;
    }

    function drawConnection(ctx, p1, p2, color, opacity) {
      ctx.globalAlpha = opacity * 0.3;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    function animate() {
      rotationRef.current.x += (targetRotationRef.current.x - rotationRef.current.x) * 0.05;
      rotationRef.current.y += (targetRotationRef.current.y - rotationRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Draw background grid
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      for (let i = 0; i < height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
      }

      // Project and sort regions
      const projected = BRAIN_REGIONS.map((region) => {
        const rotated = rotate3D(region.x, region.y, region.z, rotationRef.current.x, rotationRef.current.y);
        const scale = 400 / (400 + rotated.z);
        const px = centerX + rotated.x * scale * 1.5;
        const py = centerY + rotated.y * scale * 1.5;
        const pr = (25 + region.z * 0.05) * scale;
        const isActive = activeRegions.includes(region.id);
        return { ...region, px, py, pr, scale, isActive, z: rotated.z };
      }).sort((a, b) => a.z - b.z);

      // Draw connections between active regions
      const activeProjected = projected.filter((p) => p.isActive);
      for (let i = 0; i < activeProjected.length; i++) {
        for (let j = i + 1; j < activeProjected.length; j++) {
          drawConnection(ctx, activeProjected[i], activeProjected[j], activeProjected[i].color, 0.6);
        }
      }

      // Draw regions
      projected.forEach((p) => {
        drawSphere(ctx, p.px, p.py, p.pr, p.color, p.isActive, p.scale * 0.8);
        if (p.isActive) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 30;
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.pr * 1.5, 0, Math.PI * 2);
          ctx.strokeStyle = p.color + '66';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      });

      // Draw labels for front-facing regions
      projected.forEach((p) => {
        if (p.scale > 0.7) {
          ctx.fillStyle = p.isActive ? '#fff' : 'rgba(255,255,255,0.4)';
          ctx.font = `${p.isActive ? '600' : '400'} 11px Heebo, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(p.heb, p.px, p.py + p.pr + 16);
        }
      });

      animRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [activeRegions]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Simple hit detection could be added here
    // For now, just trigger the callback if provided
    if (onRegionClick) {
      onRegionClick(clickX, clickY);
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        style={{ width: '100%', height: '100%', cursor: 'grab' }}
      />
      {/* Legend */}
      <div style={{
        position: 'absolute',
        bottom: 16,
        left: 16,
        background: 'rgba(8,8,12,0.85)',
        backdropFilter: 'blur(12px)',
        borderRadius: 12,
        padding: 12,
        border: '1px solid rgba(255,255,255,0.06)',
        maxWidth: 220,
      }}>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 8, fontWeight: 600 }}>
          אזורי מוח פעילים
        </div>
        {BRAIN_REGIONS.filter((r) => activeRegions.includes(r.id)).map((r) => (
          <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontSize: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: r.color, boxShadow: `0 0 8px ${r.color}60` }} />
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>{r.name}</span>
          </div>
        ))}
        {activeRegions.length === 0 && (
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>התחל משחק לראות אזורים פעילים</div>
        )}
      </div>
    </div>
  );
}
