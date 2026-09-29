export type CharacterId = 'mickey' | 'minnie' | 'donald' | 'goofy';

export interface CharacterConfig {
  id: CharacterId;
  name: string;
  nameZh: string;
  title: string;
  avatarIcon: string;
  color: string;
  accentColor: string;
  earColor: string;
  skillName: string;
  skillDesc: string;
  skillKeyHint: string;
  jumpPower: number;
  speed: number;
  weight: number;
}

export interface PlayerState {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  facingRight: boolean;
  grounded: boolean;
  onWall: 'left' | 'right' | null;
  charId: CharacterId;
  canDoubleJump: boolean;
  isGliding: boolean;
  dashTimer: number;
  dashCooldown: number;
  isChargingJump: boolean;
  chargeTime: number;
  animFrame: number;
  state: 'idle' | 'run' | 'jump' | 'fall' | 'wall' | 'dash' | 'glide' | 'squash';
  squashX: number;
  squashY: number;
  hearts: number;
  maxHearts: number;
  invulnerableTimer: number;
}

export interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  type?: 'ground' | 'wood' | 'crystal' | 'cog' | 'stone' | 'cloud';
  label?: string;
  moving?: {
    axis: 'x' | 'y';
    distance: number;
    speed: number;
    initialX: number;
    initialY: number;
  };
}

export interface Mushroom {
  x: number;
  y: number;
  w: number;
  h: number;
  bouncePower: number;
  color: string;
  squishTime: number;
}

export interface Tome {
  id: number;
  name: string;
  titleZh: string;
  zone: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  rune: string;
  collected: boolean;
}

export interface Glim {
  id: number;
  x: number;
  y: number;
  radius: number;
  collected: boolean;
  color: string;
  sparkleOffset: number;
}

export interface Checkpoint {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  activated: boolean;
}

export interface SecretArea {
  x: number;
  y: number;
  w: number;
  h: number;
  revealed: boolean;
  opacity: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  type?: 'sparkle' | 'feather' | 'dust' | 'heart' | 'ring' | 'star';
  rotation?: number;
  rotSpeed?: number;
}

export interface GameStats {
  tomesCollected: number;
  totalTomes: number;
  glimsCollected: number;
  totalGlims: number;
  elapsedSeconds: number;
  jumpsCount: number;
  skillsUsedCount: number;
  hugsCount: number;
  characterPlayTime: Record<CharacterId, number>;
}
