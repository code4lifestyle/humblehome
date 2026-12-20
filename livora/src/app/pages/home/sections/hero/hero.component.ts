import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

const LOOP_MS = 20000;

/**
 * Home hero – left-aligned copy with a 20s graphic craft animation on the right
 * (stacked on tablet / mobile). Wood lines assemble into furniture, then curtains and marble settle in.
 */
@Component({
  selector: 'app-home-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HomeHeroComponent {
  protected readonly titleLines = [
    'Custom',
    'Furniture.',
    'Curtains &',
    'Home',
    'Furnishings',
    'in Dubai',
  ];

  private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('graphic');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.startGraphic());
  }

  private startGraphic(): void {
    const canvas = this.canvas()?.nativeElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      return;
    }

    const reduceMotion =
      typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frame = 0;
    let width = 0;
    let height = 0;
    const started = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const elapsed = reduceMotion ? LOOP_MS * 0.92 : (now - started) % LOOP_MS;
      drawCraftGraphic(ctx, width, height, elapsed / LOOP_MS);
      if (!reduceMotion) {
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(started);

    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion) {
        draw(performance.now());
      }
    });
    observer.observe(canvas);

    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    });
  }
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function ease(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

function span(progress: number, start: number, end: number): number {
  return ease((progress - start) / (end - start));
}

function drawCraftGraphic(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
): void {
  ctx.clearRect(0, 0, width, height);

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#f6f1e8');
  bg.addColorStop(1, '#e7dfd2');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width * 0.62, height * 0.38, 20, width * 0.55, height * 0.45, width * 0.55);
  glow.addColorStop(0, 'rgba(162, 123, 53, 0.16)');
  glow.addColorStop(1, 'rgba(162, 123, 53, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const unit = Math.min(width * 0.92, height * 0.72);
  const cx = width * 0.5;
  const floorY = height * 0.68;

  drawWall(ctx, width, height, floorY, span(progress, 0.04, 0.2));
  drawCurtains(ctx, width, height, span(progress, 0.52, 0.78));
  drawFloor(ctx, width, floorY, span(progress, 0.08, 0.22));
  drawPlanks(ctx, cx, floorY, unit, progress);
  drawSofa(ctx, cx, floorY, unit, progress);
  drawTable(ctx, cx, floorY, unit, span(progress, 0.62, 0.8));
  drawLamp(ctx, cx, floorY, unit, span(progress, 0.7, 0.86));
  drawMarble(ctx, cx, floorY, unit, span(progress, 0.74, 0.9));

  const fade = progress > 0.94 ? span(progress, 0.94, 1) : 0;
  if (fade > 0) {
    ctx.fillStyle = `rgba(246, 241, 232, ${fade})`;
    ctx.fillRect(0, 0, width, height);
  }
}

function drawWall(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  floorY: number,
  amount: number,
): void {
  if (amount <= 0) {
    return;
  }
  const x = width * 0.16;
  const w = width * 0.68;
  const y = height * 0.1;
  const h = floorY - y - 8;
  ctx.save();
  ctx.globalAlpha = amount;
  ctx.fillStyle = '#3a2c22';
  roundRect(ctx, x, y, w, h, 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(196, 165, 116, 0.22)';
  ctx.lineWidth = 1;
  const slats = 14;
  for (let i = 1; i < slats; i++) {
    const lx = x + (w * i) / slats;
    ctx.beginPath();
    ctx.moveTo(lx, y + 6);
    ctx.lineTo(lx, y + h - 6);
    ctx.stroke();
  }
  ctx.restore();
}

function drawFloor(ctx: CanvasRenderingContext2D, width: number, floorY: number, amount: number): void {
  if (amount <= 0) {
    return;
  }
  ctx.save();
  ctx.globalAlpha = amount;
  ctx.strokeStyle = 'rgba(11, 11, 10, 0.16)';
  ctx.fillStyle = 'rgba(232, 226, 216, 0.9)';
  ctx.fillRect(width * 0.08, floorY, width * 0.86, 18);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width * 0.08, floorY);
  ctx.lineTo(width * 0.94, floorY);
  ctx.stroke();
  ctx.restore();
}

function drawCurtains(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  amount: number,
): void {
  if (amount <= 0) {
    return;
  }
  const open = amount;
  const panel = width * 0.2 * (1 - open * 0.42);
  ctx.save();
  ctx.globalAlpha = 0.9 * amount;

  for (const side of [0, 1]) {
    const x = side === 0 ? 0 : width - panel;
    const grad = ctx.createLinearGradient(x, 0, x + panel, 0);
    grad.addColorStop(0, side === 0 ? '#efe6d6' : '#e4d8c4');
    grad.addColorStop(1, side === 0 ? '#e4d8c4' : '#efe6d6');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, panel, height);

    ctx.strokeStyle = 'rgba(162, 123, 53, 0.28)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
      const lx = x + (panel * i) / 5;
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.quadraticCurveTo(lx + (side === 0 ? 8 : -8), height * 0.5, lx, height);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawPlanks(
  ctx: CanvasRenderingContext2D,
  cx: number,
  floorY: number,
  unit: number,
  progress: number,
): void {
  const appear = span(progress, 0, 0.12);
  const assemble = span(progress, 0.16, 0.42);
  if (appear <= 0 || assemble >= 1) {
    return;
  }

  const planks = [
    { x: -0.34, y: -0.08, w: 0.42, h: 0.045, r: -0.18 },
    { x: 0.08, y: -0.16, w: 0.36, h: 0.04, r: 0.12 },
    { x: -0.18, y: 0.02, w: 0.5, h: 0.05, r: 0.04 },
    { x: 0.16, y: 0.04, w: 0.28, h: 0.038, r: -0.08 },
    { x: -0.02, y: -0.02, w: 0.22, h: 0.12, r: 0.2 },
  ];

  ctx.save();
  ctx.globalAlpha = appear * (1 - assemble);
  for (const plank of planks) {
    const x = cx + plank.x * unit * (1 - assemble * 0.35);
    const y = floorY + plank.y * unit - assemble * unit * 0.08;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(plank.r * (1 - assemble));
    roundRect(ctx, 0, 0, plank.w * unit, plank.h * unit, 4);
    ctx.fillStyle = '#c4a574';
    ctx.fill();
    ctx.strokeStyle = 'rgba(90, 62, 28, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(90, 62, 28, 0.18)';
    ctx.beginPath();
    ctx.moveTo(8, plank.h * unit * 0.45);
    ctx.lineTo(plank.w * unit - 8, plank.h * unit * 0.55);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawSofa(
  ctx: CanvasRenderingContext2D,
  cx: number,
  floorY: number,
  unit: number,
  progress: number,
): void {
  const frame = span(progress, 0.28, 0.5);
  const cloth = span(progress, 0.46, 0.64);
  if (frame <= 0) {
    return;
  }

  const w = unit * 0.78;
  const h = unit * 0.34;
  const x = cx - w / 2;
  const y = floorY - h - unit * 0.02;
  const rise = (1 - frame) * unit * 0.08;

  ctx.save();
  ctx.translate(0, rise);
  ctx.globalAlpha = frame;

  // wooden frame
  ctx.strokeStyle = '#8a6840';
  ctx.lineWidth = Math.max(2, unit * 0.008);
  ctx.lineJoin = 'round';
  roundRect(ctx, x, y + h * 0.28, w, h * 0.62, 10);
  ctx.stroke();
  roundRect(ctx, x + w * 0.06, y, w * 0.88, h * 0.42, 12);
  ctx.stroke();

  if (cloth > 0) {
    ctx.globalAlpha = frame * cloth;
    ctx.fillStyle = '#f7f3ec';
    roundRect(ctx, x + 4, y + h * 0.3, w - 8, h * 0.56, 12);
    ctx.fill();
    ctx.fillStyle = '#efe6d8';
    roundRect(ctx, x + w * 0.08, y + 6, w * 0.84, h * 0.36, 14);
    ctx.fill();

    ctx.fillStyle = '#cbb89a';
    roundRect(ctx, x + w * 0.16, y + h * 0.36, w * 0.28, h * 0.26, 10);
    ctx.fill();
    roundRect(ctx, x + w * 0.52, y + h * 0.36, w * 0.28, h * 0.26, 10);
    ctx.fill();

    ctx.strokeStyle = 'rgba(162, 123, 53, 0.55)';
    ctx.lineWidth = 1.25;
    roundRect(ctx, x + 4, y + h * 0.3, w - 8, h * 0.56, 12);
    ctx.stroke();
  }

  ctx.globalAlpha = frame;
  ctx.strokeStyle = '#6f5332';
  ctx.lineWidth = Math.max(2, unit * 0.007);
  ctx.beginPath();
  ctx.moveTo(x + w * 0.12, y + h * 0.9);
  ctx.lineTo(x + w * 0.1, floorY);
  ctx.moveTo(x + w * 0.88, y + h * 0.9);
  ctx.lineTo(x + w * 0.9, floorY);
  ctx.stroke();
  ctx.restore();
}

function drawTable(
  ctx: CanvasRenderingContext2D,
  cx: number,
  floorY: number,
  unit: number,
  amount: number,
): void {
  if (amount <= 0) {
    return;
  }
  const w = unit * 0.26;
  const h = unit * 0.055;
  const x = cx - w / 2;
  const y = floorY - h + (1 - amount) * 16;
  ctx.save();
  ctx.globalAlpha = amount;
  ctx.fillStyle = '#3a2a1c';
  roundRect(ctx, x, y, w, h * 0.42, 3);
  ctx.fill();
  ctx.fillStyle = '#2a1d14';
  ctx.fillRect(x + w * 0.12, y + h * 0.42, unit * 0.012, h * 0.7);
  ctx.fillRect(x + w * 0.84, y + h * 0.42, unit * 0.012, h * 0.7);
  ctx.restore();
}

function drawLamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  floorY: number,
  unit: number,
  amount: number,
): void {
  if (amount <= 0) {
    return;
  }
  const x = cx - unit * 0.46;
  const top = floorY - unit * 0.42;
  ctx.save();
  ctx.globalAlpha = amount;
  ctx.strokeStyle = '#8a6840';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, floorY);
  ctx.lineTo(x, top + unit * 0.06);
  ctx.stroke();

  const glow = ctx.createRadialGradient(x, top, 2, x, top, unit * 0.12);
  glow.addColorStop(0, 'rgba(255, 236, 196, 0.95)');
  glow.addColorStop(1, 'rgba(255, 236, 196, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, top, unit * 0.12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f7f1e4';
  ctx.beginPath();
  ctx.arc(x, top, unit * 0.035, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(162, 123, 53, 0.7)';
  ctx.stroke();
  ctx.restore();
}

function drawMarble(
  ctx: CanvasRenderingContext2D,
  cx: number,
  floorY: number,
  unit: number,
  amount: number,
): void {
  if (amount <= 0) {
    return;
  }
  const w = unit * 0.16;
  const h = unit * 0.045;
  const x = cx + unit * 0.34;
  const y = floorY - unit * 0.16 + (1 - amount) * 12;
  ctx.save();
  ctx.globalAlpha = amount;
  ctx.fillStyle = '#f4f1ec';
  roundRect(ctx, x, y, w, h, 3);
  ctx.fill();
  ctx.strokeStyle = 'rgba(11, 11, 10, 0.18)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(162, 123, 53, 0.35)';
  ctx.beginPath();
  ctx.moveTo(x + 6, y + h * 0.4);
  ctx.bezierCurveTo(x + w * 0.4, y + 2, x + w * 0.6, y + h - 2, x + w - 6, y + h * 0.55);
  ctx.stroke();
  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}
