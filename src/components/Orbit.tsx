import { useEffect, useRef } from 'react';

// Shade the tube once at device resolution. Only its transform moves on hover.
function drawLoop(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 660 * scale;
  canvas.height = 600 * scale;
  ctx.scale(scale, scale);
  const point = (t: number) => {
    const x = 223 * Math.cos(t) + 33 * Math.cos(2 * t + 0.7);
    const y = 126 * Math.sin(t) + 48 * Math.sin(3 * t - 0.8);
    return [311 + 0.84 * x + 0.54 * y, 308 - 0.54 * x + 0.84 * y];
  };
  const step = Math.PI / 1500;
  for (let t = 1.6; t < 1.6 + 2 * Math.PI + step; t += step) {
    const [x, y] = point(t);
    const [a, b] = point(t + step);
    const angle = Math.atan2(b - y, a - x);
    const radius = 53 + 13 * Math.cos(3 * t + 0.7);
    const light = Math.sin(2 * t + 1.6);
    const hue = 273 + 40 * Math.sin(t - 1) + light * 19;
    const rim = 0.32 + 0.18 * Math.sin(angle - 0.2);
    ctx.setTransform(scale, 0, 0, scale, x * scale, y * scale);
    ctx.rotate(angle);
    const stripe = ctx.createLinearGradient(0, -radius, 0, radius);
    stripe.addColorStop(0, 'hsl(' + (hue + 26) + ' 92% 87%)');
    stripe.addColorStop(0.085, 'hsl(' + hue + ' 95% 76%)');
    stripe.addColorStop(rim, 'hsl(' + (hue - 18) + ' 100% 94%)');
    stripe.addColorStop(rim + 0.055, 'rgba(255,255,255,0.95)');
    stripe.addColorStop(rim + 0.18, 'hsl(' + (hue + 22) + ' 97% 85%)');
    stripe.addColorStop(0.8, 'hsl(' + (hue - 13) + ' 90% ' + (71 + light * 6) + '%)');
    stripe.addColorStop(0.948, 'hsl(' + (hue - 23) + ' 88% 79%)');
    stripe.addColorStop(1, 'hsl(' + (hue + 42) + ' 95% 90%)');
    ctx.fillStyle = stripe;
    ctx.fillRect(-1.6, -radius, 3.2, radius * 2);
  }
}
export default function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvas.current) drawLoop(canvas.current);
  }, []);
  return <canvas ref={canvas} className="orbit" aria-hidden="true" />;
}
