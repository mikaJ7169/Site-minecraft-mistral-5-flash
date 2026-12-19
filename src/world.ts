export type Dimension = 'overworld' | 'nether' | 'end';

type BlockKind =
  | 'grass'
  | 'dirt'
  | 'stone'
  | 'wood'
  | 'leaves'
  | 'water'
  | 'planks'
  | 'roof'
  | 'door'
  | 'glass'
  | 'netherrack'
  | 'soulSand'
  | 'glowstone'
  | 'lava'
  | 'obsidian'
  | 'endStone'
  | 'endCrystal'
  | 'cloud';

type Block = {
  x: number;
  y: number;
  z: number;
  kind: BlockKind;
};

type Point = {
  x: number;
  y: number;
};

type FaceColors = [string, string, string];

type Particle = {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
};

const palettes: Record<BlockKind, FaceColors> = {
  grass: ['#a8d85f', '#668c3c', '#405f2d'],
  dirt: ['#94643d', '#66432c', '#442d20'],
  stone: ['#8b8d86', '#5d605b', '#3d403d'],
  wood: ['#b98a52', '#795431', '#4e3524'],
  leaves: ['#75ad3d', '#426d29', '#294a22'],
  water: ['#62d4df', '#2b8fa5', '#1c5f78'],
  planks: ['#c79a5b', '#8a6238', '#5d4128'],
  roof: ['#d36a4c', '#8e3f32', '#602c27'],
  door: ['#76513a', '#493328', '#2b211d'],
  glass: ['#a5e4e8', '#5b9da8', '#386573'],
  netherrack: ['#a84c50', '#682f3b', '#401f2c'],
  soulSand: ['#75604f', '#4b3b35', '#302729'],
  glowstone: ['#ffd77a', '#d88b45', '#8d4c32'],
  lava: ['#ffd45e', '#f26a2e', '#a92e24'],
  obsidian: ['#514367', '#2d263e', '#191725'],
  endStone: ['#d8dfa2', '#929b68', '#5d6749'],
  endCrystal: ['#e2a8ff', '#9b5bd0', '#5d318d'],
  cloud: ['#e8eee9', '#aab8b2', '#7f918c'],
};

const dimensionDetails = {
  overworld: {
    particle: '#c8ff78',
    cloudAlpha: 0.12,
  },
  nether: {
    particle: '#ff9a52',
    cloudAlpha: 0.025,
  },
  end: {
    particle: '#d89aff',
    cloudAlpha: 0.035,
  },
} as const;

const cloudBlocks: Block[] = [
  { x: -5, y: -2, z: 7, kind: 'cloud' },
  { x: -4, y: -2, z: 7, kind: 'cloud' },
  { x: -3, y: -2, z: 7, kind: 'cloud' },
  { x: -4, y: -1, z: 7, kind: 'cloud' },
  { x: 2, y: -5, z: 8, kind: 'cloud' },
  { x: 3, y: -5, z: 8, kind: 'cloud' },
  { x: 4, y: -5, z: 8, kind: 'cloud' },
  { x: 3, y: -4, z: 8, kind: 'cloud' },
];

function generateBlocks(dimension: Dimension): Block[] {
  const blocks: Block[] = [];
  const heights = new Map<string, number>();
  const topKind: BlockKind = dimension === 'overworld' ? 'grass' : dimension === 'nether' ? 'netherrack' : 'endStone';
  const middleKind: BlockKind = dimension === 'overworld' ? 'dirt' : dimension === 'nether' ? 'netherrack' : 'endStone';
  const deepKind: BlockKind = dimension === 'nether' ? 'soulSand' : dimension === 'end' ? 'obsidian' : 'stone';

  for (let x = -4; x <= 4; x += 1) {
    for (let y = -4; y <= 4; y += 1) {
      if (x * x + y * y > 18) continue;
      const edge = Math.abs(x) + Math.abs(y);
      const inHouse = dimension === 'overworld' && x >= -1 && x <= 1 && y >= -2 && y <= 0;
      const height = inHouse ? 2 : edge > 5 ? 0 : edge > 3 ? 1 : 2 + ((x * x + y * 3 + 12) % 2);
      heights.set(`${x},${y}`, height);
      for (let z = -2; z <= height; z += 1) {
        if (z === -2 && edge > 4) continue;
        const kind = z === height ? topKind : z >= height - 1 ? middleKind : deepKind;
        blocks.push({ x, y, z, kind });
      }
    }
  }

  if (dimension === 'overworld') {
    const pond = [[2, -2], [3, -2], [2, -1], [3, -1]];
    pond.forEach(([x, y]) => {
      const height = heights.get(`${x},${y}`);
      if (height === undefined) return;
      const index = blocks.findIndex((block) => block.x === x && block.y === y && block.z === height);
      if (index >= 0) blocks[index].kind = 'water';
    });

    for (let x = -1; x <= 1; x += 1) {
      for (let y = -2; y <= 0; y += 1) {
        const perimeter = x === -1 || x === 1 || y === -2 || y === 0;
        if (perimeter) {
          blocks.push({ x, y, z: 3, kind: 'planks' }, { x, y, z: 4, kind: 'planks' });
        }
        blocks.push({ x, y, z: 5, kind: 'roof' });
      }
    }
    blocks.push({ x: 0, y: 0, z: 6, kind: 'roof' });
    const doorIndex = blocks.findIndex((block) => block.x === 0 && block.y === 0 && block.z === 3);
    if (doorIndex >= 0) blocks[doorIndex].kind = 'door';
    const windowIndex = blocks.findIndex((block) => block.x === -1 && block.y === 0 && block.z === 4);
    if (windowIndex >= 0) blocks[windowIndex].kind = 'glass';

    const addTree = (x: number, y: number) => {
      const height = heights.get(`${x},${y}`) ?? 1;
      for (let z = height + 1; z <= height + 3; z += 1) {
        blocks.push({ x, y, z, kind: 'wood' });
      }
      for (let dx = -1; dx <= 1; dx += 1) {
        for (let dy = -1; dy <= 1; dy += 1) {
          if (Math.abs(dx) + Math.abs(dy) < 2 || (dx === 0 && dy === 0)) {
            blocks.push({ x: x + dx, y: y + dy, z: height + 3, kind: 'leaves' });
          }
        }
      }
      blocks.push(
        { x, y, z: height + 4, kind: 'leaves' },
        { x: x - 1, y, z: height + 4, kind: 'leaves' },
        { x: x + 1, y, z: height + 4, kind: 'leaves' },
        { x, y: y - 1, z: height + 4, kind: 'leaves' },
        { x, y: y + 1, z: height + 4, kind: 'leaves' },
      );
    };
    addTree(-3, 0);
    addTree(-2, 3);
    addTree(2, 2);
  } else {
    const towers = dimension === 'nether' ? [[-2, 0], [2, 1], [0, -3]] : [[-2, 0], [2, 1], [0, -3], [-1, 3]];
    towers.forEach(([x, y], index) => {
      const height = heights.get(`${x},${y}`) ?? 1;
      const towerHeight = 2 + (index % 3);
      for (let z = height + 1; z <= height + towerHeight; z += 1) {
        blocks.push({ x, y, z, kind: 'obsidian' });
      }
      blocks.push({
        x,
        y,
        z: height + towerHeight + 1,
        kind: dimension === 'nether' ? 'glowstone' : 'endCrystal',
      });
    });

    if (dimension === 'nether') {
      blocks.push(
        { x: 3, y: 0, z: 1, kind: 'lava' },
        { x: 3, y: -1, z: 1, kind: 'lava' },
        { x: -3, y: -2, z: 2, kind: 'glowstone' },
      );
    }
  }

  blocks.push(
    { x: -5, y: 2, z: 1, kind: topKind },
    { x: -5, y: 2, z: 0, kind: middleKind },
    { x: 4, y: -3, z: 2, kind: topKind },
    { x: 4, y: -3, z: 1, kind: middleKind },
  );

  return blocks.sort((a, b) => {
    const depth = a.x + a.y + a.z - (b.x + b.y + b.z);
    return depth || a.z - b.z || a.x - b.x || a.y - b.y;
  });
}

export class VoxelWorld {
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly reducedMotion: boolean;
  private blocks: Block[];
  private dimension: Dimension;
  private width = 0;
  private height = 0;
  private frame = 0;
  private visible = true;
  private pointer = { x: 0, y: 0 };
  private pointerTarget = { x: 0, y: 0 };
  private readonly particles: Particle[];
  private readonly resizeObserver: ResizeObserver;
  private readonly intersectionObserver: IntersectionObserver;

  constructor(canvas: HTMLCanvasElement, dimension: Dimension = 'overworld', interactive = true) {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D non disponible');
    this.canvas = canvas;
    this.context = context;
    this.dimension = dimension;
    this.blocks = generateBlocks(dimension);
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.particles = Array.from({ length: 28 }, (_, index) => ({
      x: ((index * 37) % 101) / 101 - 0.5,
      y: ((index * 61) % 97) / 97,
      size: 1.5 + (index % 4),
      speed: 0.25 + (index % 5) * 0.08,
      phase: index * 0.73,
    }));

    this.resizeObserver = new ResizeObserver(() => {
      this.resize();
      if (this.reducedMotion) this.draw(0);
    });
    this.resizeObserver.observe(canvas);

    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this.start();
    });
    this.intersectionObserver.observe(canvas);

    if (interactive && !this.reducedMotion) {
      const parent = canvas.parentElement ?? canvas;
      parent.addEventListener('pointermove', this.onPointerMove);
      parent.addEventListener('pointerleave', this.onPointerLeave);
    }
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    this.resize();
    this.start();
  }

  setDimension(dimension: Dimension) {
    this.dimension = dimension;
    this.blocks = generateBlocks(dimension);
    if (this.reducedMotion) this.draw(0);
  }

  private onPointerMove = (event: PointerEvent) => {
    const bounds = this.canvas.getBoundingClientRect();
    this.pointerTarget.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    this.pointerTarget.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  };

  private onPointerLeave = () => {
    this.pointerTarget = { x: 0, y: 0 };
  };

  private onVisibilityChange = () => {
    if (!document.hidden) this.start();
  };

  private resize() {
    const bounds = this.canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.width = bounds.width;
    this.height = bounds.height;
    this.canvas.width = Math.max(1, Math.round(bounds.width * ratio));
    this.canvas.height = Math.max(1, Math.round(bounds.height * ratio));
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (this.reducedMotion) this.draw(0);
  }

  private start() {
    if (!this.frame && this.visible && !document.hidden) {
      this.frame = requestAnimationFrame(this.render);
    }
  }

  private render = (time: number) => {
    this.frame = 0;
    if (!this.visible || document.hidden) return;
    this.draw(time);
    if (!this.reducedMotion) this.frame = requestAnimationFrame(this.render);
  };

  private draw(time: number) {
    if (!this.width || !this.height) return;
    const ctx = this.context;
    const seconds = time * 0.001;
    this.pointer.x += (this.pointerTarget.x - this.pointer.x) * 0.045;
    this.pointer.y += (this.pointerTarget.y - this.pointer.y) * 0.045;
    const scale = Math.min(this.width / 620, this.height / 610) * 1.08;
    const origin = {
      x: this.width * 0.5 + this.pointer.x * 15,
      y: this.height * 0.46 + this.pointer.y * 10 + Math.sin(seconds * 0.8) * 7,
    };
    const project = (x: number, y: number, z: number): Point => ({
      x: origin.x + (x - y) * 31 * scale,
      y: origin.y + (x + y) * 15.5 * scale - z * 27 * scale,
    });

    ctx.clearRect(0, 0, this.width, this.height);
    ctx.lineJoin = 'round';

    cloudBlocks.forEach((block, index) => {
      const drift = Math.sin(seconds * 0.18 + index * 0.2) * 0.35;
      this.drawBlock({ ...block, x: block.x + drift }, project, scale, dimensionDetails[this.dimension].cloudAlpha);
    });

    this.blocks.forEach((block) => {
      const isLiquid = block.kind === 'water' || block.kind === 'lava';
      const bob = isLiquid ? Math.sin(seconds * 2 + block.x + block.y) * 0.025 : 0;
      this.drawBlock({ ...block, z: block.z + bob }, project, scale, isLiquid ? 0.9 : 1);
    });

    const particleColor = dimensionDetails[this.dimension].particle;
    this.particles.forEach((particle) => {
      const progress = (particle.y + seconds * particle.speed * 0.08) % 1;
      const x = this.width * (0.5 + particle.x * 0.82) + Math.sin(seconds + particle.phase) * 12;
      const y = this.height * (0.82 - progress * 0.68);
      const alpha = Math.sin(progress * Math.PI) * 0.55;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particleColor;
      const size = particle.size * Math.max(0.7, scale);
      ctx.fillRect(x, y, size, size);
    });
    ctx.globalAlpha = 1;
  }

  private drawBlock(
    block: Block,
    project: (x: number, y: number, z: number) => Point,
    scale: number,
    alpha: number,
  ) {
    const ctx = this.context;
    const point = project(block.x, block.y, block.z);
    const width = 31 * scale;
    const height = 15.5 * scale;
    const depth = 27 * scale;
    const colors = palettes[block.kind];
    ctx.globalAlpha = alpha;

    ctx.beginPath();
    ctx.moveTo(point.x - width, point.y);
    ctx.lineTo(point.x, point.y + height);
    ctx.lineTo(point.x, point.y + height + depth);
    ctx.lineTo(point.x - width, point.y + depth);
    ctx.closePath();
    ctx.fillStyle = colors[1];
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(point.x, point.y + height);
    ctx.lineTo(point.x + width, point.y);
    ctx.lineTo(point.x + width, point.y + depth);
    ctx.lineTo(point.x, point.y + height + depth);
    ctx.closePath();
    ctx.fillStyle = colors[2];
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(point.x, point.y - height);
    ctx.lineTo(point.x + width, point.y);
    ctx.lineTo(point.x, point.y + height);
    ctx.lineTo(point.x - width, point.y);
    ctx.closePath();
    ctx.fillStyle = colors[0];
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = Math.max(0.35, scale * 0.65);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}
