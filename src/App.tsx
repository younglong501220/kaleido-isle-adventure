/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { gamePause } from './pauseControl';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { CharacterId, Checkpoint, GameStats, Glim, Mushroom, Particle, Platform, PlayerState, SecretArea, Tome } from './types';
import {
  CHARACTERS,
  generateInitialGlims,
  INITIAL_CHECKPOINTS,
  INITIAL_MUSHROOMS,
  INITIAL_PLATFORMS,
  INITIAL_SECRET_AREAS,
  INITIAL_TOMES,
  LEVEL_BOUNDS,
  TEMPLE_GATE
} from './levelData';
import { soundEngine } from './audio';
import {
  drawBackground,
  drawCheckpoints,
  drawGlims,
  drawMushrooms,
  drawParticles,
  drawPlatforms,
  drawPlayer,
  drawSecretAreas,
  drawTempleGate,
  drawTomes
} from './renderers';
import { HUD } from './components/HUD';
import { CharacterBar } from './components/CharacterBar';
import { TouchControls } from './components/TouchControls';
import { GuideModal } from './components/GuideModal';
import { VictoryModal } from './components/VictoryModal';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 遊戲狀態與角色
  const [activeCharId, setActiveCharId] = useState<CharacterId>('kit');
  const [hearts, setHearts] = useState(3);
  const [maxHearts] = useState(3);
  const [tomes, setTomes] = useState<Tome[]>(() => JSON.parse(JSON.stringify(INITIAL_TOMES)));
  const [glims, setGlims] = useState<Glim[]>(() => generateInitialGlims());
  const [isMuted, setIsMuted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isVictoryOpen, setIsVictoryOpen] = useState(false);
  // 說明或過關視窗打開時不能暫停
  const pauseBlockedRef = useRef(false);
  pauseBlockedRef.current = isGuideOpen || isVictoryOpen;
  useEffect(
    () =>
      gamePause.mount({
        container: document.querySelector('main'),
        top: 12,
        right: 12,
        canPause: () => !pauseBlockedRef.current,
      }),
    [],
  );

  // 統計數據
  const [stats, setStats] = useState<GameStats>({
    tomesCollected: 0,
    totalTomes: 3,
    glimsCollected: 0,
    totalGlims: 50,
    elapsedSeconds: 0,
    jumpsCount: 0,
    skillsUsedCount: 0,
    hugsCount: 0,
    characterPlayTime: {
      kit: 0,
      luna: 0,
      rollo: 0,
      hopp: 0
    }
  });

  // 物理與互動參照
  const playerRef = useRef<PlayerState>({
    x: 100,
    y: 650,
    w: 36,
    h: 52,
    vx: 0,
    vy: 0,
    facingRight: true,
    grounded: false,
    onWall: null,
    charId: 'kit',
    canDoubleJump: true,
    isGliding: false,
    dashTimer: 0,
    dashCooldown: 0,
    isChargingJump: false,
    chargeTime: 0,
    animFrame: 0,
    state: 'idle',
    squashX: 1,
    squashY: 1,
    hearts: 3,
    maxHearts: 3,
    invulnerableTimer: 0
  });

  const platformsRef = useRef<Platform[]>(JSON.parse(JSON.stringify(INITIAL_PLATFORMS)));
  const mushroomsRef = useRef<Mushroom[]>(JSON.parse(JSON.stringify(INITIAL_MUSHROOMS)));
  const tomesRef = useRef<Tome[]>(JSON.parse(JSON.stringify(INITIAL_TOMES)));
  const glimsRef = useRef<Glim[]>(generateInitialGlims());
  const checkpointsRef = useRef<Checkpoint[]>(JSON.parse(JSON.stringify(INITIAL_CHECKPOINTS)));
  const secretsRef = useRef<SecretArea[]>(JSON.parse(JSON.stringify(INITIAL_SECRET_AREAS)));
  const particlesRef = useRef<Particle[]>([]);
  const cameraRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const activeCheckpointPos = useRef<{ x: number; y: number }>({ x: 100, y: 650 });

  // 鍵盤狀態與觸控狀態
  const keysRef = useRef<Record<string, boolean>>({});
  const touchStateRef = useRef<{ left: boolean; right: boolean; jump: boolean }>({
    left: false,
    right: false,
    jump: false
  });

  // 同步當前角色到 playerRef
  useEffect(() => {
    playerRef.current.charId = activeCharId;
  }, [activeCharId]);

  // 新增粒子輔助函式
  const addParticles = useCallback((
    x: number,
    y: number,
    color: string,
    count: number = 8,
    type: Particle['type'] = 'sparkle',
    speedMult: number = 1
  ) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 4 + 1.5) * speedMult;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (type === 'heart' ? 2 : 0),
        size: Math.random() * 4 + 3,
        color,
        alpha: 1,
        life: 25 + Math.floor(Math.random() * 15),
        maxLife: 40,
        type,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.2
      });
    }
  }, []);

  // 切換角色
  const switchCharacter = useCallback((id: CharacterId) => {
    setActiveCharId(id);
    playerRef.current.charId = id;
    playerRef.current.squashX = 1.3;
    playerRef.current.squashY = 0.7;
    soundEngine.playSwitchChar();

    const charConfig = CHARACTERS[id];
    addParticles(
      playerRef.current.x + playerRef.current.w / 2,
      playerRef.current.y + playerRef.current.h / 2,
      charConfig.color,
      12,
      'star'
    );
  }, [addParticles]);

  // 擁抱夥伴技能 (Friend Hug)
  const hugFriend = useCallback(() => {
    setStats(prev => ({ ...prev, hugsCount: prev.hugsCount + 1 }));
    setHearts(prev => Math.min(3, prev + 1));
    playerRef.current.hearts = Math.min(3, playerRef.current.hearts + 1);
    soundEngine.playHug();

    addParticles(
      playerRef.current.x + playerRef.current.w / 2,
      playerRef.current.y + playerRef.current.h * 0.3,
      '#f43f5e',
      10,
      'heart'
    );
  }, [addParticles]);

  // 觸發角色專屬技能 (Rollo 衝刺等)
  const triggerSkill = useCallback(() => {
    const p = playerRef.current;
    if (p.charId === 'rollo' && p.dashTimer <= 0 && p.dashCooldown <= 0) {
      p.vx = p.facingRight ? 18 : -18;
      p.dashTimer = 16;
      p.dashCooldown = 35;
      soundEngine.playDash();
      setStats(prev => ({ ...prev, skillsUsedCount: prev.skillsUsedCount + 1 }));

      addParticles(
        p.x + p.w / 2,
        p.y + p.h / 2,
        '#ffffff',
        14,
        'feather',
        1.5
      );
    } else if (p.charId === 'kit' && p.canDoubleJump && !p.grounded) {
      // 小楓二段跳
      p.vy = CHARACTERS.kit.jumpPower * 0.95;
      p.canDoubleJump = false;
      p.squashX = 0.8;
      p.squashY = 1.3;
      soundEngine.playDoubleJump();
      setStats(prev => ({
        ...prev,
        jumpsCount: prev.jumpsCount + 1,
        skillsUsedCount: prev.skillsUsedCount + 1
      }));

      addParticles(p.x + p.w / 2, p.y + p.h, '#fbbf24', 12, 'ring');
    }
  }, [addParticles]);

  // 音樂與靜音控制
  const handleToggleMute = useCallback(() => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    setIsMusicPlaying(soundEngine.isMusicActive());
  }, []);

  const handleToggleMusic = useCallback(() => {
    const active = soundEngine.toggleBGM();
    setIsMusicPlaying(active);
  }, []);

  // 重新開始
  const handleRestart = useCallback(() => {
    const initialGlims = generateInitialGlims();
    glimsRef.current = initialGlims;
    setGlims(initialGlims);

    const initialTomes = JSON.parse(JSON.stringify(INITIAL_TOMES));
    tomesRef.current = initialTomes;
    setTomes(initialTomes);

    const initialCheckpoints = JSON.parse(JSON.stringify(INITIAL_CHECKPOINTS));
    checkpointsRef.current = initialCheckpoints;

    const initialSecrets = JSON.parse(JSON.stringify(INITIAL_SECRET_AREAS));
    secretsRef.current = initialSecrets;

    playerRef.current = {
      x: 100,
      y: 650,
      w: 36,
      h: 52,
      vx: 0,
      vy: 0,
      facingRight: true,
      grounded: false,
      onWall: null,
      charId: 'kit',
      canDoubleJump: true,
      isGliding: false,
      dashTimer: 0,
      dashCooldown: 0,
      isChargingJump: false,
      chargeTime: 0,
      animFrame: 0,
      state: 'idle',
      squashX: 1,
      squashY: 1,
      hearts: 3,
      maxHearts: 3,
      invulnerableTimer: 0
    };
    activeCheckpointPos.current = { x: 100, y: 650 };
    setActiveCharId('kit');
    setHearts(3);
    setIsVictoryOpen(false);

    setStats({
      tomesCollected: 0,
      totalTomes: 3,
      glimsCollected: 0,
      totalGlims: initialGlims.length,
      elapsedSeconds: 0,
      jumpsCount: 0,
      skillsUsedCount: 0,
      hugsCount: 0,
      characterPlayTime: { kit: 0, luna: 0, rollo: 0, hopp: 0 }
    });
  }, []);

  // 鍵盤監聽事件
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 避免方向鍵與空白鍵觸發頁面捲動
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }

      keysRef.current[e.code] = true;

      // 快速切換主角 1~4
      if (e.code === 'Digit1') switchCharacter('kit');
      if (e.code === 'Digit2') switchCharacter('luna');
      if (e.code === 'Digit3') switchCharacter('rollo');
      if (e.code === 'Digit4') switchCharacter('hopp');

      // 特殊技能 J 或 Shift
      if (e.code === 'KeyJ' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        triggerSkill();
      }

      // 擁抱夥伴 H
      if (e.code === 'KeyH') {
        hugFriend();
      }

      // 如果尚未開啟背景音樂，在第一次互動時啟用
      if (!soundEngine.isMusicActive() && !soundEngine.getMuted()) {
        soundEngine.startBGM();
        setIsMusicPlaying(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [switchCharacter, triggerSkill, hugFriend]);

  // 計時器每秒累計時間與統計
  useEffect(() => {
    const timer = setInterval(() => {
      if (gamePause.isPaused()) return; // 暫停時不計時
      setStats(prev => {
        const nextTime = { ...prev.characterPlayTime };
        nextTime[playerRef.current.charId] = (nextTime[playerRef.current.charId] || 0) + 1;
        return {
          ...prev,
          elapsedSeconds: prev.elapsedSeconds + 1,
          characterPlayTime: nextTime
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 核心遊戲循環 (Game Loop: Update + Physics + Render)
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 視窗自適應縮放
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      // 暫停中不更新也不重畫，畫面停在暫停前那一格
      if (gamePause.isPaused()) {
        animId = requestAnimationFrame(loop);
        return;
      }

      const p = playerRef.current;
      const charConfig = CHARACTERS[p.charId];
      const keys = keysRef.current;
      const touch = touchStateRef.current;

      // 1. 移動平台位置更新
      platformsRef.current.forEach(plat => {
        if (plat.moving) {
          const m = plat.moving;
          const offset = Math.sin(currentTime * 0.001 * m.speed) * m.distance;
          if (m.axis === 'x') {
            const oldX = plat.x;
            plat.x = m.initialX + offset;
            // 若玩家站在其上，隨平台移動
            if (p.grounded && p.x + p.w > plat.x && p.x < plat.x + plat.w && Math.abs(p.y + p.h - plat.y) < 6) {
              p.x += plat.x - oldX;
            }
          } else {
            const oldY = plat.y;
            plat.y = m.initialY + offset;
            if (p.grounded && p.x + p.w > plat.x && p.x < plat.x + plat.w && Math.abs(p.y + p.h - oldY) < 6) {
              p.y = plat.y - p.h;
            }
          }
        }
      });

      // 2. 玩家水平輸入與移動
      if (p.dashTimer > 0) {
        p.dashTimer--;
      } else {
        const moveLeft = keys['KeyA'] || keys['ArrowLeft'] || touch.left;
        const moveRight = keys['KeyD'] || keys['ArrowRight'] || touch.right;

        if (moveLeft && !moveRight) {
          p.vx = -charConfig.speed;
          p.facingRight = false;
          p.animFrame++;
        } else if (moveRight && !moveLeft) {
          p.vx = charConfig.speed;
          p.facingRight = true;
          p.animFrame++;
        } else {
          p.vx *= 0.76;
        }
      }

      if (p.dashCooldown > 0) {
        p.dashCooldown--;
      }

      // 3. 跳躍與特殊滑翔判斷
      const jumpPressed = keys['KeyW'] || keys['ArrowUp'] || keys['Space'] || touch.jump;

      if (jumpPressed) {
        if (p.grounded) {
          // 地面起跳
          p.vy = charConfig.jumpPower;
          p.grounded = false;
          p.canDoubleJump = true;
          p.squashX = 0.75;
          p.squashY = 1.35;
          soundEngine.playJump(p.charId);
          setStats(prev => ({ ...prev, jumpsCount: prev.jumpsCount + 1 }));
          addParticles(p.x + p.w / 2, p.y + p.h, '#ffffff', 6, 'dust');
        } else if (p.onWall) {
          // 蹬牆跳 (Wall Jump!)
          p.vy = charConfig.jumpPower * 0.95;
          p.vx = p.onWall === 'left' ? charConfig.speed * 1.5 : -charConfig.speed * 1.5;
          p.facingRight = p.onWall === 'left';
          p.onWall = null;
          p.canDoubleJump = true;
          p.squashX = 0.8;
          p.squashY = 1.25;
          soundEngine.playWallJump();
          setStats(prev => ({ ...prev, jumpsCount: prev.jumpsCount + 1 }));
          addParticles(p.x + (p.facingRight ? 0 : p.w), p.y + p.h / 2, '#a855f7', 8, 'sparkle');
        } else if (p.charId === 'kit' && p.canDoubleJump && p.vy > -2) {
          // 小楓二段跳
          p.vy = charConfig.jumpPower * 0.95;
          p.canDoubleJump = false;
          p.squashX = 0.8;
          p.squashY = 1.3;
          soundEngine.playDoubleJump();
          setStats(prev => ({ ...prev, jumpsCount: prev.jumpsCount + 1, skillsUsedCount: prev.skillsUsedCount + 1 }));
          addParticles(p.x + p.w / 2, p.y + p.h, '#fbbf24', 12, 'ring');
        }
      }

      // 露娜葉傘滑翔 (Leaf Glide)
      if (p.charId === 'luna' && jumpPressed && p.vy > 0 && !p.grounded) {
        p.vy = 1.5;
        p.isGliding = true;
        if (Math.random() < 0.1) {
          addParticles(p.x + p.w / 2 + (Math.random() - 0.5) * 20, p.y - 10, '#f472b6', 1, 'sparkle');
        }
      } else {
        p.isGliding = false;
      }

      // 4. 重力與位置物理步進
      const gravity = p.isGliding ? 0.2 : charConfig.weight;
      p.vy += gravity;

      // 蹬牆下滑阻力
      if (p.onWall && p.vy > 1.8) {
        p.vy = 1.8;
      }

      p.x += p.vx;
      p.y += p.vy;

      // 恢復形變
      p.squashX += (1 - p.squashX) * 0.15;
      p.squashY += (1 - p.squashY) * 0.15;

      // 邊界限制
      if (p.x < 0) p.x = 0;
      if (p.x > LEVEL_BOUNDS.width - p.w) p.x = LEVEL_BOUNDS.width - p.w;

      // 跌入深淵掉出地圖時重生至當前存檔點
      if (p.y > LEVEL_BOUNDS.height + 100) {
        p.x = activeCheckpointPos.current.x;
        p.y = activeCheckpointPos.current.y;
        p.vx = 0;
        p.vy = 0;
        p.hearts = Math.max(1, p.hearts - 1);
        setHearts(p.hearts);
        addParticles(p.x + p.w / 2, p.y + p.h / 2, '#38bdf8', 15, 'star');
      }

      // 5. 平台碰撞偵測 (AABB)
      p.grounded = false;
      p.onWall = null;

      platformsRef.current.forEach(plat => {
        // 水平左右牆面檢測
        const isHorizOverlap = p.x + p.w > plat.x && p.x < plat.x + plat.w;
        const isVertOverlap = p.y + p.h > plat.y + 4 && p.y < plat.y + plat.h - 4;

        if (isVertOverlap) {
          // 碰到左側邊緣
          if (p.x + p.w >= plat.x && p.x + p.w <= plat.x + 12 && p.vx > 0) {
            p.x = plat.x - p.w;
            p.vx = 0;
            if (!p.grounded && p.vy > 0) p.onWall = 'right';
          }
          // 碰到右側邊緣
          else if (p.x <= plat.x + plat.w && p.x >= plat.x + plat.w - 12 && p.vx < 0) {
            p.x = plat.x + plat.w;
            p.vx = 0;
            if (!p.grounded && p.vy > 0) p.onWall = 'left';
          }
        }

        // 垂直腳踩地面檢測
        if (
          isHorizOverlap &&
          p.y + p.h >= plat.y &&
          p.y + p.h <= plat.y + 22 &&
          p.vy >= 0
        ) {
          p.y = plat.y - p.h;
          p.vy = 0;
          p.grounded = true;
          p.canDoubleJump = true;
          p.onWall = null;
        }
      });

      // 6. 彈跳蘑菇互動
      mushroomsRef.current.forEach(m => {
        if (m.squishTime > 0) m.squishTime--;
        if (
          p.x + p.w > m.x &&
          p.x < m.x + m.w &&
          p.y + p.h >= m.y &&
          p.y + p.h <= m.y + 24 &&
          p.vy > 0
        ) {
          p.vy = m.bouncePower;
          m.squishTime = 16;
          p.squashX = 0.65;
          p.squashY = 1.45;
          soundEngine.playBounce();
          addParticles(m.x + m.w / 2, m.y + 5, m.color, 12, 'star', 1.2);
        }
      });

      // 7. 魔法書收集偵測
      tomesRef.current.forEach(t => {
        if (
          !t.collected &&
          p.x + p.w > t.x &&
          p.x < t.x + t.w &&
          p.y + p.h > t.y &&
          p.y < t.y + t.h
        ) {
          t.collected = true;
          const collectedCount = tomesRef.current.filter(item => item.collected).length;
          setTomes([...tomesRef.current]);
          setStats(prev => ({ ...prev, tomesCollected: collectedCount }));
          soundEngine.playTomeCollect();

          // 壯麗魔法粒子環
          addParticles(t.x + t.w / 2, t.y + t.h / 2, t.color, 24, 'star', 1.8);
          addParticles(t.x + t.w / 2, t.y + t.h / 2, '#ffffff', 14, 'ring');
        }
      });

      // 8. 螢光微粒 (Glims) 收集偵測
      glimsRef.current.forEach(g => {
        if (!g.collected) {
          const dx = (p.x + p.w / 2) - g.x;
          const dy = (p.y + p.h / 2) - g.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 36) {
            g.collected = true;
            soundEngine.playGlim();
            addParticles(g.x, g.y, g.color, 8, 'sparkle');
            setStats(prev => ({
              ...prev,
              glimsCollected: prev.glimsCollected + 1
            }));
          }
        }
      });

      // 9. 信標存檔點啟用檢測
      checkpointsRef.current.forEach(cp => {
        if (
          !cp.activated &&
          p.x + p.w > cp.x &&
          p.x < cp.x + cp.w &&
          p.y + p.h > cp.y &&
          p.y < cp.y + cp.h
        ) {
          cp.activated = true;
          activeCheckpointPos.current = { x: cp.x + 8, y: cp.y };
          soundEngine.playCheckpoint();
          addParticles(cp.x + 16, cp.y + 12, '#22c55e', 14, 'star');
        }
      });

      // 10. 秘密區域淡入淡出遮罩
      secretsRef.current.forEach(sec => {
        const isInside =
          p.x + p.w > sec.x &&
          p.x < sec.x + sec.w &&
          p.y + p.h > sec.y &&
          p.y < sec.y + sec.h;

        if (isInside) {
          sec.opacity = Math.max(0.1, sec.opacity - 0.05);
        } else {
          sec.opacity = Math.min(0.95, sec.opacity + 0.03);
        }
      });

      // 11. 神廟通關檢查
      const allTomesFound = tomesRef.current.every(t => t.collected);
      if (
        allTomesFound &&
        p.x + p.w > TEMPLE_GATE.x + 30 &&
        p.x < TEMPLE_GATE.x + TEMPLE_GATE.w - 30 &&
        p.y + p.h >= TEMPLE_GATE.y + 20 &&
        !isVictoryOpen
      ) {
        setIsVictoryOpen(true);
        soundEngine.playVictory();
        addParticles(TEMPLE_GATE.x + TEMPLE_GATE.w / 2, TEMPLE_GATE.y + 80, '#facc15', 30, 'star', 2);
      }

      // 12. 平滑攝影機跟隨
      const targetCamX = p.x + p.w / 2 - canvas.width / 2;
      const targetCamY = p.y + p.h / 2 - canvas.height / 2;
      cameraRef.current.x += (targetCamX - cameraRef.current.x) * 0.08;
      cameraRef.current.y += (targetCamY - cameraRef.current.y) * 0.08;

      // 邊界防溢出
      const maxCamX = Math.max(0, LEVEL_BOUNDS.width - canvas.width);
      const maxCamY = Math.max(0, LEVEL_BOUNDS.height - canvas.height);
      cameraRef.current.x = Math.max(0, Math.min(cameraRef.current.x, maxCamX));
      cameraRef.current.y = Math.max(0, Math.min(cameraRef.current.y, maxCamY));

      // 13. 粒子狀態更新
      particlesRef.current.forEach(pt => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life--;
        pt.alpha = pt.life / pt.maxLife;
        if (pt.rotation !== undefined && pt.rotSpeed !== undefined) {
          pt.rotation += pt.rotSpeed;
        }
      });
      particlesRef.current = particlesRef.current.filter(pt => pt.life > 0);

      // --- 渲染階段 ---
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 繪製多層視差背景
      drawBackground(ctx, canvas.width, canvas.height, cameraRef.current.x, cameraRef.current.y, currentTime);

      // 將畫布坐標平移至攝影機視角
      ctx.save();
      ctx.translate(-cameraRef.current.x, -cameraRef.current.y);

      // 繪製大聖殿終點大門
      const tomesCollectedCount = tomesRef.current.filter(t => t.collected).length;
      drawTempleGate(ctx, TEMPLE_GATE, tomesCollectedCount, currentTime);

      // 繪製遊戲平台
      drawPlatforms(ctx, platformsRef.current, currentTime);

      // 繪製存檔點信標
      drawCheckpoints(ctx, checkpointsRef.current, currentTime);

      // 繪製彈跳蘑菇
      drawMushrooms(ctx, mushroomsRef.current);

      // 繪製螢光微粒 Glims
      drawGlims(ctx, glimsRef.current, currentTime);

      // 繪製失落魔法書
      drawTomes(ctx, tomesRef.current, currentTime);

      // 繪製粒子特效
      drawParticles(ctx, particlesRef.current);

      // 繪製玩家角色 (小楓 / 露娜 / 洛洛 / 蹦蹦)
      drawPlayer(ctx, p);

      // 繪製隱藏藤蔓區 (覆蓋在最上層)
      drawSecretAreas(ctx, secretsRef.current);

      ctx.restore();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [addParticles, isVictoryOpen]);

  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-slate-950 font-['Noto_Sans_TC',sans-serif]">
      {/* 頂部 HUD (狀態欄、生命值、魔法書追蹤、功能鍵) */}
      <HUD
        activeCharId={activeCharId}
        hearts={hearts}
        maxHearts={maxHearts}
        tomes={tomes}
        glimsCount={stats.glimsCollected}
        totalGlims={stats.totalGlims}
        elapsedSeconds={stats.elapsedSeconds}
        isMuted={isMuted}
        isMusicPlaying={isMusicPlaying}
        onToggleMute={handleToggleMute}
        onToggleMusic={handleToggleMusic}
        onOpenGuide={() => setIsGuideOpen(true)}
        onRestart={handleRestart}
        onHugFriend={hugFriend}
      />

      {/* 核心遊戲畫布主區域 */}
      <main className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center bg-black">
        <canvas
          ref={canvasRef}
          className="w-full h-full block cursor-crosshair touch-none"
        />

        {/* 行動裝置觸控虛擬手把 (浮於畫布底部兩側) */}
        <div className="absolute bottom-2 left-0 right-0 md:hidden pointer-events-none">
          <TouchControls
            activeCharId={activeCharId}
            onPressLeft={active => { touchStateRef.current.left = active; }}
            onPressRight={active => { touchStateRef.current.right = active; }}
            onPressJump={active => { touchStateRef.current.jump = active; }}
            onPressSkill={triggerSkill}
            onPressHug={hugFriend}
          />
        </div>
      </main>

      {/* 底部角色無縫切換列 */}
      <footer className="w-full bg-slate-950/90 border-t border-purple-900/60 z-30">
        <CharacterBar
          activeCharId={activeCharId}
          onSelectCharacter={switchCharacter}
        />
      </footer>

      {/* 操作手冊與角色秘笈彈窗 */}
      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* 通關慶祝統計彈窗 */}
      <VictoryModal
        isOpen={isVictoryOpen}
        stats={stats}
        onRestart={handleRestart}
      />
    </div>
  );
}
