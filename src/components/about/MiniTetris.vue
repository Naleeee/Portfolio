<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { observe, unobserve } from "@/composables/useSharedObserver";

interface MiniTetrisProps {
  size?: number;
  speed?: number;
}

const props = withDefaults(defineProps<MiniTetrisProps>(), {
  size: 140,
  speed: 400,
});

const canvasRef = ref<HTMLCanvasElement | null>(null);
const containerRef = ref<HTMLDivElement | null>(null);
const prefersReducedMotion =
  typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;

const COLS = 10;
const ROWS = 20;

const PIECES = [
  { shape: [[1, 1, 1, 1]], color: "#00bcd4" }, // I
  {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: "#ffb271",
  }, // O
  {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
    ],
    color: "#9c27b0",
  }, // T
  {
    shape: [
      [1, 0],
      [1, 0],
      [1, 1],
    ],
    color: "#ff7721",
  }, // L
  {
    shape: [
      [0, 1],
      [0, 1],
      [1, 1],
    ],
    color: "#2196f3",
  }, // J
  {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
    color: "#4caf50",
  }, // S
  {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
    ],
    color: "#f44336",
  }, // Z
];

let grid: (string | null)[][] = [];
let currentPiece: { shape: number[][]; color: string; x: number; y: number } | null = null;
let rafId: number | null = null;
let lastTick = 0;
let isVisible = false;
let started = false;

function createGrid(): (string | null)[][] {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

function randomPiece() {
  const p = PIECES[Math.floor(Math.random() * PIECES.length)];
  return {
    shape: p.shape,
    color: p.color,
    x: Math.floor((COLS - p.shape[0].length) / 2),
    y: 0,
  };
}

function collides(piece: typeof currentPiece, grd: typeof grid): boolean {
  if (!piece) return false;
  for (let r = 0; r < piece.shape.length; r++) {
    for (let c = 0; c < piece.shape[r].length; c++) {
      if (!piece.shape[r][c]) continue;
      const nx = piece.x + c;
      const ny = piece.y + r;
      if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
      if (ny >= 0 && grd[ny][nx]) return true;
    }
  }
  return false;
}

function merge(piece: typeof currentPiece, grd: typeof grid) {
  if (!piece) return;
  for (let r = 0; r < piece.shape.length; r++) {
    for (let c = 0; c < piece.shape[r].length; c++) {
      if (!piece.shape[r][c]) continue;
      const ny = piece.y + r;
      const nx = piece.x + c;
      if (ny >= 0 && ny < ROWS && nx >= 0 && nx < COLS) {
        grd[ny][nx] = piece.color;
      }
    }
  }
}

function clearRows(grd: typeof grid) {
  for (let r = ROWS - 1; r >= 0; r--) {
    if (grd[r].every((cell) => cell !== null)) {
      grd.splice(r, 1);
      grd.unshift(Array(COLS).fill(null));
      r++; // recheck same row
    }
  }
}

function findBestMove(piece: typeof currentPiece, grd: typeof grid) {
  if (!piece) return { x: 0, rotation: 0 };
  let bestScore = -Infinity;
  let bestX = piece.x;
  let bestRotation = 0;

  for (let rot = 0; rot < 4; rot++) {
    let shape = piece.shape;
    for (let i = 0; i < rot; i++) {
      shape = rotate(shape);
    }

    for (let x = -2; x < COLS; x++) {
      const test = { shape, color: piece.color, x, y: piece.y };
      if (collides(test, grd)) continue;

      // Drop to bottom
      while (!collides({ ...test, y: test.y + 1 }, grd)) {
        test.y++;
      }

      // Score: prefer lower placement + filled rows + less holes
      const tempGrid = grd.map((row) => [...row]);
      merge(test, tempGrid);
      let cleared = 0;
      for (let r = 0; r < ROWS; r++) {
        if (tempGrid[r].every((cell) => cell !== null)) cleared++;
      }
      const height = ROWS - test.y;
      const score = cleared * 10 - height + test.y * 0.5;

      if (score > bestScore) {
        bestScore = score;
        bestX = x;
        bestRotation = rot;
      }
    }
  }
  return { x: bestX, rotation: bestRotation };
}

function rotate(shape: number[][]): number[][] {
  const rows = shape.length;
  const cols = shape[0].length;
  const result: number[][] = [];
  for (let c = 0; c < cols; c++) {
    result.push([]);
    for (let r = rows - 1; r >= 0; r--) {
      result[c].push(shape[r][c]);
    }
  }
  return result;
}

function draw() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const cellW = canvas.width / COLS;
  const cellH = canvas.height / ROWS;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw grid
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c]) {
        ctx.fillStyle = grid[r][c]!;
        ctx.fillRect(c * cellW + 0.5, r * cellH + 0.5, cellW - 1, cellH - 1);
      }
    }
  }

  // Draw current piece
  if (currentPiece) {
    ctx.fillStyle = currentPiece.color;
    for (let r = 0; r < currentPiece.shape.length; r++) {
      for (let c = 0; c < currentPiece.shape[r].length; c++) {
        if (!currentPiece.shape[r][c]) continue;
        const x = (currentPiece.x + c) * cellW + 0.5;
        const y = (currentPiece.y + r) * cellH + 0.5;
        ctx.fillRect(x, y, cellW - 1, cellH - 1);
      }
    }
  }

  // Ground line
  ctx.strokeStyle = "rgba(120, 120, 120, 0.3)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, canvas.height - 0.5);
  ctx.lineTo(canvas.width, canvas.height - 0.5);
  ctx.stroke();
}

function tick() {
  if (!currentPiece || !isVisible) return;

  const next = { ...currentPiece, y: currentPiece.y + 1 };
  if (collides(next, grid)) {
    merge(currentPiece, grid);
    clearRows(grid);
    currentPiece = randomPiece();
    // AI: decide best position
    const move = findBestMove(currentPiece, grid);
    for (let i = 0; i < move.rotation; i++) {
      currentPiece.shape = rotate(currentPiece.shape);
    }
    currentPiece.x = move.x;

    if (collides(currentPiece, grid)) {
      // Game over — restart
      grid = createGrid();
      currentPiece = randomPiece();
    }
  } else {
    currentPiece.y++;
  }

  draw();
}

function gameLoop(timestamp: number) {
  if (timestamp - lastTick >= props.speed) {
    tick();
    lastTick = timestamp;
  }
  rafId = requestAnimationFrame(gameLoop);
}

function startLoop() {
  if (rafId !== null) return;
  lastTick = performance.now();
  rafId = requestAnimationFrame(gameLoop);
}

function stopLoop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function init() {
  grid = createGrid();
  currentPiece = randomPiece();
  const move = findBestMove(currentPiece, grid);
  for (let i = 0; i < move.rotation; i++) {
    currentPiece!.shape = rotate(currentPiece!.shape);
  }
  currentPiece!.x = move.x;
  draw();
}

onMounted(() => {
  if (prefersReducedMotion) return;

  if (containerRef.value) {
    observe(containerRef.value, (entry) => {
      isVisible = entry.isIntersecting;
      if (entry.isIntersecting) {
        if (!started) {
          started = true;
          init();
        }
        startLoop();
      } else {
        stopLoop();
      }
    });
  }
});

onBeforeUnmount(() => {
  stopLoop();
  if (containerRef.value) unobserve(containerRef.value);
});
</script>

<template>
  <div
    ref="containerRef"
    class="bg-secondary-300/5 overflow-hidden rounded-2xl p-2"
    :style="{ width: `${props.size + 16}px` }"
  >
    <canvas
      ref="canvasRef"
      class="block"
      :width="props.size * 2"
      :height="props.size * 4"
      :style="{ width: `${props.size}px`, height: `${props.size * 2}px` }"
    />
  </div>
</template>
