import { CharacterId, Checkpoint, Glim, Mushroom, Particle, Platform, PlayerState, SecretArea, Tome } from './types';
import { CHARACTERS, TEMPLE_GATE } from './levelData';

// 繪製背景與多層視差圖層
export function drawBackground(
  ctx: CanvasRenderingContext2D,
  viewW: number,
  viewH: number,
  camX: number,
  camY: number,
  animTime: number
) {
  // 1. 深邃夢幻漸層天空
  const skyGrad = ctx.createLinearGradient(0, 0, 0, viewH);
  skyGrad.addColorStop(0, '#100c26');   // 深紫夜空
  skyGrad.addColorStop(0.4, '#2e1065'); // 萬華神秘紫
  skyGrad.addColorStop(0.75, '#4c1d95');// 奇幻紫晶
  skyGrad.addColorStop(1, '#0f172a');   // 地平線夜色
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewW, viewH);

  // 2. 遠景星空與奇幻發光星辰
  ctx.save();
  const starCount = 35;
  for (let i = 0; i < starCount; i++) {
    const starX = ((i * 123.45 - camX * 0.04) % viewW + viewW) % viewW;
    const starY = (i * 47.89) % (viewH * 0.65);
    const twinkle = Math.sin(animTime * 0.003 + i) * 0.4 + 0.6;
    const size = (i % 3 === 0 ? 3.5 : 2) * twinkle;

    ctx.fillStyle = i % 2 === 0 ? `rgba(254, 240, 138, ${twinkle * 0.9})` : `rgba(224, 231, 255, ${twinkle * 0.8})`;
    ctx.beginPath();
    ctx.arc(starX, starY, size, 0, Math.PI * 2);
    ctx.fill();

    // 十字芒星
    if (i % 5 === 0) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${twinkle * 0.6})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(starX - size * 2.5, starY);
      ctx.lineTo(starX + size * 2.5, starY);
      ctx.moveTo(starX, starY - size * 2.5);
      ctx.lineTo(starX, starY + size * 2.5);
      ctx.stroke();
    }
  }

  // 萬華巨大的雙月/星體
  const moonX = ((viewW * 0.78 - camX * 0.03) % viewW + viewW) % viewW;
  const moonGrad = ctx.createRadialGradient(moonX, 90, 10, moonX, 90, 65);
  moonGrad.addColorStop(0, '#fef08a');
  moonGrad.addColorStop(0.6, '#fde047');
  moonGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = moonGrad;
  ctx.beginPath();
  ctx.arc(moonX, 90, 65, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fef9c3';
  ctx.beginPath();
  ctx.arc(moonX - 5, 85, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3. 視差遠景：群島剪影 (速度 0.15)
  ctx.save();
  ctx.translate(-camX * 0.15, -camY * 0.08);
  ctx.fillStyle = 'rgba(76, 29, 149, 0.45)';

  // 翠苔遠景巨樹群
  for (let i = 0; i < 6; i++) {
    const islandX = i * 650 + 100;
    ctx.beginPath();
    ctx.ellipse(islandX, 580, 240, 80, 0, 0, Math.PI * 2);
    ctx.fill();

    // 遠景萬華圓形手繪樹冠
    ctx.beginPath();
    ctx.arc(islandX - 80, 480, 60, 0, Math.PI * 2);
    ctx.arc(islandX + 40, 460, 80, 0, Math.PI * 2);
    ctx.arc(islandX + 110, 490, 50, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 4. 視差中景：浮空島嶼與巨型古老齒輪 (速度 0.35)
  ctx.save();
  ctx.translate(-camX * 0.35, -camY * 0.2);
  ctx.fillStyle = 'rgba(88, 28, 135, 0.65)';
  ctx.strokeStyle = 'rgba(147, 51, 234, 0.4)';
  ctx.lineWidth = 3;

  for (let i = 0; i < 8; i++) {
    const fx = i * 500 + 60;
    const fy = 540 + Math.sin(i * 1.5) * 50;

    ctx.beginPath();
    ctx.roundRect(fx, fy, 220, 50, [25, 25, 10, 10]);
    ctx.fill();
    ctx.stroke();

    // 齒輪剪影
    if (i % 2 === 1) {
      const rot = animTime * 0.0008 + i;
      ctx.save();
      ctx.translate(fx + 110, fy - 60);
      ctx.rotate(rot);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.stroke();
      for (let t = 0; t < 8; t++) {
        const rad = (t * Math.PI) / 4;
        ctx.fillRect(-6, -42, 12, 12);
        ctx.rotate(Math.PI / 4);
      }
      ctx.restore();
    }
  }
  ctx.restore();
}

// 繪製遊戲平台與場景建築
export function drawPlatforms(
  ctx: CanvasRenderingContext2D,
  platforms: Platform[],
  animTime: number
) {
  platforms.forEach(plat => {
    ctx.save();

    // 平台陰影
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;

    if (plat.type === 'ground' || plat.type === 'wood') {
      // 翠苔花園苔蘚平台
      ctx.fillStyle = '#3b0764'; // 深紫黑土基底
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(plat.x, plat.y, plat.w, plat.h, [14, 14, 8, 8]);
      ctx.fill();
      ctx.stroke();

      // 鮮綠苔蘚頂部飾條
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.roundRect(plat.x + 3, plat.y + 2, plat.w - 6, 8, 4);
      ctx.fill();

      // 垂墜綠葉小飾品
      ctx.fillStyle = '#059669';
      for (let vx = plat.x + 20; vx < plat.x + plat.w - 15; vx += 32) {
        ctx.beginPath();
        ctx.arc(vx, plat.y + 12, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (plat.type === 'cog') {
      // 齒輪鎮城工藝齒輪平台
      ctx.fillStyle = '#451a03'; // 深青銅古銅色
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(plat.x, plat.y, plat.w, plat.h, 8);
      ctx.fill();
      ctx.stroke();

      // 齒輪鉚釘裝飾
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(plat.x + 4, plat.y + 2, plat.w - 8, 4);
      for (let rx = plat.x + 15; rx < plat.x + plat.w - 10; rx += 25) {
        ctx.beginPath();
        ctx.arc(rx, plat.y + plat.h / 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (plat.type === 'cloud' || plat.type === 'crystal') {
      // 星象天文台晶體/浮雲平台
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(plat.x, plat.y, plat.w, plat.h, [16, 16, 16, 16]);
      ctx.fill();
      ctx.stroke();

      // 晶體螢光流光
      ctx.fillStyle = '#e879f9';
      ctx.beginPath();
      ctx.roundRect(plat.x + 4, plat.y + 2, plat.w - 8, 6, 3);
      ctx.fill();
    } else {
      // 萬華神廟聖殿基座
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(plat.x, plat.y, plat.w, plat.h, [10, 10, 4, 4]);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(plat.x + 4, plat.y + 2, plat.w - 8, 6);
    }

    // 平台浮動呼吸指示 (如果是移動平台)
    if (plat.moving) {
      const arrowPhase = Math.sin(animTime * 0.005) * 4;
      ctx.fillStyle = '#fef08a';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      if (plat.moving.axis === 'x') {
        ctx.fillText('◀  ▶', plat.x + plat.w / 2 + arrowPhase, plat.y + plat.h - 5);
      } else {
        ctx.fillText('▲ ▼', plat.x + plat.w / 2, plat.y + plat.h - 5 + arrowPhase);
      }
    }

    ctx.restore();
  });
}

// 繪製彈跳蘑菇
export function drawMushrooms(
  ctx: CanvasRenderingContext2D,
  mushrooms: Mushroom[]
) {
  mushrooms.forEach(m => {
    ctx.save();
    const squish = m.squishTime > 0 ? (m.squishTime / 15) * 8 : 0;

    // 蘑菇柄
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(m.x + m.w * 0.3, m.y + m.h * 0.5 - squish, m.w * 0.4, m.h * 0.55 + squish, [0, 0, 4, 4]);
    ctx.fill();
    ctx.stroke();

    // 蘑菇傘帽 (半圓 + 擠壓效果)
    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.ellipse(
      m.x + m.w / 2,
      m.y + m.h * 0.5 + squish * 0.5,
      m.w * 0.5 + squish * 0.8,
      m.h * 0.5 - squish * 0.5,
      0,
      Math.PI,
      0
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 傘帽圓點
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(m.x + m.w * 0.5, m.y + m.h * 0.25 + squish * 0.5, 4.5, 0, Math.PI * 2);
    ctx.arc(m.x + m.w * 0.25, m.y + m.h * 0.4 + squish * 0.5, 3.5, 0, Math.PI * 2);
    ctx.arc(m.x + m.w * 0.75, m.y + m.h * 0.4 + squish * 0.5, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // 頂部彈力星星符號
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', m.x + m.w / 2, m.y - 2);

    ctx.restore();
  });
}

// 繪製失落魔法書
export function drawTomes(
  ctx: CanvasRenderingContext2D,
  tomes: Tome[],
  animTime: number
) {
  tomes.forEach(t => {
    if (t.collected) return;
    ctx.save();

    const hover = Math.sin(animTime * 0.005 + t.id * 2) * 8;
    const posY = t.y + hover;

    // 光輝外環
    const auraGrad = ctx.createRadialGradient(
      t.x + t.w / 2, posY + t.h / 2, 5,
      t.x + t.w / 2, posY + t.h / 2, 45
    );
    auraGrad.addColorStop(0, t.color);
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(t.x + t.w / 2, posY + t.h / 2, 45, 0, Math.PI * 2);
    ctx.fill();

    // 魔法書立體封面
    ctx.fillStyle = '#1e1b4b';
    ctx.strokeStyle = t.color;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(t.x, posY, t.w, t.h, [6, 12, 6, 6]);
    ctx.fill();
    ctx.stroke();

    // 金質書脊與邊角包邊
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(t.x, posY, 6, t.h);

    // 書本封面符文
    ctx.fillStyle = '#ffffff';
    ctx.font = '18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.rune, t.x + t.w / 2 + 2, posY + t.h / 2);

    // 環繞旋轉魔法粒子
    for (let i = 0; i < 3; i++) {
      const angle = animTime * 0.004 + (i * Math.PI * 2) / 3;
      const orbX = t.x + t.w / 2 + Math.cos(angle) * 28;
      const orbY = posY + t.h / 2 + Math.sin(angle) * 14;
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.arc(orbX, orbY, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  });
}

// 繪製收集用螢光微粒 (Glims)
export function drawGlims(
  ctx: CanvasRenderingContext2D,
  glims: Glim[],
  animTime: number
) {
  glims.forEach(g => {
    if (g.collected) return;
    ctx.save();

    const hover = Math.sin(animTime * 0.006 + g.sparkleOffset) * 4;
    const y = g.y + hover;

    // 閃爍發光
    const pulse = Math.sin(animTime * 0.008 + g.sparkleOffset) * 0.25 + 0.75;
    ctx.fillStyle = g.color;
    ctx.shadowColor = g.color;
    ctx.shadowBlur = 10 * pulse;

    // 鑽石/星形多邊形
    ctx.beginPath();
    ctx.moveTo(g.x, y - g.radius * 1.3);
    ctx.lineTo(g.x + g.radius, y);
    ctx.lineTo(g.x, y + g.radius * 1.3);
    ctx.lineTo(g.x - g.radius, y);
    ctx.closePath();
    ctx.fill();

    // 內核高光白芯
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(g.x, y, g.radius * 0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });
}

// 繪製信標存檔點
export function drawCheckpoints(
  ctx: CanvasRenderingContext2D,
  checkpoints: Checkpoint[],
  animTime: number
) {
  checkpoints.forEach(cp => {
    ctx.save();

    // 石柱基座
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cp.x + 8, cp.y + 20, 16, 40, [4, 4, 0, 0]);
    ctx.fill();
    ctx.stroke();

    // 頂部燈籠神龕
    ctx.fillStyle = cp.activated ? '#22c55e' : '#475569';
    ctx.strokeStyle = cp.activated ? '#86efac' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cp.x + 16, cp.y + 12, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 燈芯火焰或發光核心
    if (cp.activated) {
      const flameFlicker = Math.sin(animTime * 0.015 + cp.id) * 2;
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#4ade80';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(cp.x + 16, cp.y + 12 + flameFlicker * 0.5, 6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(cp.x + 16, cp.y + 12, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  });
}

// 繪製終點神廟大門
export function drawTempleGate(
  ctx: CanvasRenderingContext2D,
  gate: typeof TEMPLE_GATE,
  tomesCount: number,
  animTime: number
) {
  ctx.save();
  const isOpen = tomesCount >= 3;

  // 神廟巨石門柱
  ctx.fillStyle = '#1e1b4b';
  ctx.strokeStyle = isOpen ? '#facc15' : '#64748b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(gate.x, gate.y, gate.w, gate.h, [60, 60, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // 門框內部拱門
  const innerW = gate.w - 30;
  const innerH = gate.h - 20;
  const innerX = gate.x + 15;
  const innerY = gate.y + 20;

  if (isOpen) {
    // 解鎖後炫彩傳送門
    const portalGrad = ctx.createLinearGradient(innerX, innerY, innerX, innerY + innerH);
    portalGrad.addColorStop(0, '#38bdf8');
    portalGrad.addColorStop(0.5, '#ec4899');
    portalGrad.addColorStop(1, '#eab308');
    ctx.fillStyle = portalGrad;
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, [45, 45, 0, 0]);
    ctx.fill();

    // 漩渦流光
    const wave = Math.sin(animTime * 0.008) * 10;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(innerX + innerW / 2, innerY + innerH / 2, innerW * 0.35 + wave * 0.2, innerH * 0.35 - wave * 0.2, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ 聖殿開啟！走入通關 ✨', gate.x + gate.w / 2, gate.y + gate.h / 2);
  } else {
    // 鎖定狀態：展示 3 個插槽
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, [45, 45, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`萬華失落封印`, gate.x + gate.w / 2, gate.y + 55);
    ctx.font = '13px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`已收集魔法書: ${tomesCount} / 3`, gate.x + gate.w / 2, gate.y + 80);

    // 3 個凹槽圓孔
    const slotColors = ['#06b6d4', '#f59e0b', '#ec4899'];
    for (let i = 0; i < 3; i++) {
      const sx = gate.x + 35 + i * 45;
      const sy = gate.y + 125;
      ctx.beginPath();
      ctx.arc(sx, sy, 16, 0, Math.PI * 2);
      ctx.fillStyle = i < tomesCount ? slotColors[i] : '#1e293b';
      ctx.fill();
      ctx.strokeStyle = i < tomesCount ? '#ffffff' : '#475569';
      ctx.lineWidth = 3;
      ctx.stroke();

      if (i < tomesCount) {
        ctx.fillStyle = '#ffffff';
        ctx.font = '14px sans-serif';
        ctx.fillText('📖', sx, sy + 5);
      }
    }
  }

  ctx.restore();
}

// 繪製隱藏藤蔓區域
export function drawSecretAreas(
  ctx: CanvasRenderingContext2D,
  secrets: SecretArea[]
) {
  secrets.forEach(sec => {
    ctx.save();
    ctx.fillStyle = `rgba(15, 23, 42, ${sec.opacity})`;
    ctx.beginPath();
    ctx.roundRect(sec.x, sec.y, sec.w, sec.h, 16);
    ctx.fill();

    // 藤蔓與葉片紋理
    ctx.strokeStyle = `rgba(16, 185, 129, ${sec.opacity * 0.8})`;
    ctx.lineWidth = 4;
    for (let lx = sec.x + 15; lx < sec.x + sec.w; lx += 25) {
      ctx.beginPath();
      ctx.moveTo(lx, sec.y);
      ctx.bezierCurveTo(lx + 10, sec.y + sec.h * 0.4, lx - 10, sec.y + sec.h * 0.7, lx, sec.y + sec.h);
      ctx.stroke();
    }

    if (sec.opacity < 0.6) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.9)';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🌿 發現秘密通道！', sec.x + sec.w / 2, sec.y + 30);
    }

    ctx.restore();
  });
}

// 繪製特效粒子
export function drawParticles(
  ctx: CanvasRenderingContext2D,
  particles: Particle[]
) {
  particles.forEach(p => {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;

    if (p.type === 'heart') {
      ctx.font = `${p.size * 2}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('❤️', p.x, p.y);
    } else if (p.type === 'star') {
      ctx.font = `${p.size * 2}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✨', p.x, p.y);
    } else if (p.type === 'feather') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation || 0);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.8, p.size * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (p.type === 'ring') {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  });
}

// --- 手繪卡通角色繪製引擎 (萬華島奇遇記 風格) ---
export function drawPlayer(
  ctx: CanvasRenderingContext2D,
  p: PlayerState
) {
  ctx.save();

  // 定位到角色中心，支援面朝左右翻轉
  const centerX = p.x + p.w / 2;
  const bottomY = p.y + p.h;
  ctx.translate(centerX, bottomY);
  if (!p.facingRight) {
    ctx.scale(-1, 1);
  }

  // 擠壓與拉伸 (Squash & Stretch) 物理計算
  ctx.scale(p.squashX, p.squashY);

  const cConfig = CHARACTERS[p.charId];
  const isMoving = Math.abs(p.vx) > 0.4 && p.grounded;
  const bounceY = isMoving ? -Math.abs(Math.sin(p.animFrame * 0.35)) * 6 : 0;
  const legCycle = isMoving ? Math.sin(p.animFrame * 0.35) * 8 : 0;

  // 1. 地面投射陰影
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 18 * p.squashX, 6 * p.squashY, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. 角色渲染分發
  if (p.charId === 'kit') {
    drawKit(ctx, bounceY, legCycle, p);
  } else if (p.charId === 'luna') {
    drawLuna(ctx, bounceY, legCycle, p);
  } else if (p.charId === 'rollo') {
    drawRollo(ctx, bounceY, legCycle, p);
  } else if (p.charId === 'hopp') {
    drawHopp(ctx, bounceY, legCycle, p);
  }

  // 蹬牆下滑煙塵特效
  if (p.onWall) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(p.facingRight ? 18 : -18, -10, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// 繪製狐狸探險家 小楓 (Kit) — original
function drawKit(
  ctx: CanvasRenderingContext2D,
  bounceY: number,
  legCycle: number,
  _p: PlayerState
) {
  const rootY = -24 + bounceY;
  // Legs + boots
  ctx.fillStyle = '#7c2d12';
  ctx.fillRect(-9 + legCycle, -14 + bounceY, 6, 12);
  ctx.fillRect(3 - legCycle, -14 + bounceY, 6, 12);
  ctx.fillStyle = '#44403c';
  ctx.beginPath();
  ctx.ellipse(-6 + legCycle, -2, 7, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(6 - legCycle, -2, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  // Bushy tail
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.ellipse(-16, rootY + 4, 10, 6, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff7ed';
  ctx.beginPath();
  ctx.ellipse(-23, rootY - 1, 4, 3, -0.6, 0, Math.PI * 2);
  ctx.fill();
  // Explorer vest body
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.ellipse(0, rootY + 4, 11, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#65a30d';
  ctx.fillRect(-11, rootY - 2, 22, 10);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(-2, rootY - 2, 4, 10);
  // Head
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.moveTo(-12, rootY - 20);
  ctx.quadraticCurveTo(0, rootY - 34, 12, rootY - 20);
  ctx.quadraticCurveTo(16, rootY - 10, 4, rootY - 6);
  ctx.lineTo(-4, rootY - 6);
  ctx.quadraticCurveTo(-14, rootY - 10, -12, rootY - 20);
  ctx.fill();
  // Pointed ears
  ctx.beginPath();
  ctx.moveTo(-11, rootY - 22); ctx.lineTo(-9, rootY - 38); ctx.lineTo(-2, rootY - 28); ctx.closePath();
  ctx.moveTo(11, rootY - 22); ctx.lineTo(9, rootY - 38); ctx.lineTo(2, rootY - 28); ctx.closePath();
  ctx.fill();
  // Muzzle + eyes + nose
  ctx.fillStyle = '#fff7ed';
  ctx.beginPath();
  ctx.ellipse(7, rootY - 12, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.arc(3, rootY - 20, 2, 0, Math.PI * 2);
  ctx.arc(14, rootY - 13, 2, 0, Math.PI * 2);
  ctx.fill();
}

// 繪製月兔 露娜 (Luna) — original, glides with a leaf umbrella
function drawLuna(
  ctx: CanvasRenderingContext2D,
  bounceY: number,
  legCycle: number,
  p: PlayerState
) {
  const rootY = -24 + bounceY;
  // Feet
  ctx.fillStyle = '#e5e7eb';
  ctx.beginPath();
  ctx.ellipse(-6 + legCycle, -3, 7, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(6 - legCycle, -3, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  // Body (lavender cape)
  ctx.fillStyle = '#a78bfa';
  ctx.beginPath();
  ctx.moveTo(-10, rootY - 4);
  ctx.lineTo(10, rootY - 4);
  ctx.lineTo(14, rootY + 18);
  ctx.lineTo(-14, rootY + 18);
  ctx.closePath();
  ctx.fill();
  // Head
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(0, rootY - 14, 11, 0, Math.PI * 2);
  ctx.fill();
  // Long ears
  ctx.beginPath();
  ctx.ellipse(-5, rootY - 34, 4, 12, -0.15, 0, Math.PI * 2);
  ctx.ellipse(5, rootY - 34, 4, 12, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c4b5fd';
  ctx.beginPath();
  ctx.ellipse(-5, rootY - 33, 2, 8, -0.15, 0, Math.PI * 2);
  ctx.ellipse(5, rootY - 33, 2, 8, 0.15, 0, Math.PI * 2);
  ctx.fill();
  // Face
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.arc(5, rootY - 15, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f9a8d4';
  ctx.beginPath();
  ctx.arc(9, rootY - 10, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Leaf umbrella when gliding
  if (p.isGliding) {
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, rootY - 6);
    ctx.lineTo(0, rootY - 56);
    ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.ellipse(0, rootY - 58, 26, 10, 0, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#166534';
    ctx.beginPath();
    ctx.moveTo(-24, rootY - 58);
    ctx.lineTo(24, rootY - 58);
    ctx.stroke();
  }
}

// 繪製小犀牛 洛洛 (Rollo) — original, charges forward
function drawRollo(
  ctx: CanvasRenderingContext2D,
  bounceY: number,
  legCycle: number,
  _p: PlayerState
) {
  const rootY = -20 + bounceY;
  // Stubby legs
  ctx.fillStyle = '#64748b';
  ctx.fillRect(-10 + legCycle * 0.6, -12 + bounceY, 7, 12);
  ctx.fillRect(4 - legCycle * 0.6, -12 + bounceY, 7, 12);
  // Round body
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.ellipse(-2, rootY + 2, 15, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Red scarf
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(4, rootY - 8, 6, 14);
  // Head
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.ellipse(10, rootY - 10, 11, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // Horn
  ctx.fillStyle = '#f5f5f4';
  ctx.beginPath();
  ctx.moveTo(16, rootY - 14);
  ctx.lineTo(26, rootY - 24);
  ctx.lineTo(20, rootY - 10);
  ctx.closePath();
  ctx.fill();
  // Ear + eye + nostril
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.ellipse(4, rootY - 20, 3, 5, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.arc(12, rootY - 13, 2, 0, Math.PI * 2);
  ctx.arc(19, rootY - 6, 1.2, 0, Math.PI * 2);
  ctx.fill();
}

// 繪製長腿樹蛙 蹦蹦 (Hopp) — original, super spring jump
function drawHopp(
  ctx: CanvasRenderingContext2D,
  bounceY: number,
  legCycle: number,
  _p: PlayerState
) {
  const rootY = -34 + bounceY;
  // Long springy legs
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, rootY + 14);
  ctx.lineTo(-12 + legCycle, rootY + 24);
  ctx.lineTo(-6 + legCycle, -2);
  ctx.moveTo(6, rootY + 14);
  ctx.lineTo(12 - legCycle, rootY + 24);
  ctx.lineTo(6 - legCycle, -2);
  ctx.stroke();
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.ellipse(-6 + legCycle, -2, 7, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(6 - legCycle, -2, 7, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  // Body
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.ellipse(0, rootY + 6, 12, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#bbf7d0';
  ctx.beginPath();
  ctx.ellipse(3, rootY + 9, 7, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head with bulging eyes
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.ellipse(2, rootY - 10, 13, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-4, rootY - 18, 6, 0, Math.PI * 2);
  ctx.arc(9, rootY - 18, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-4, rootY - 18, 4, 0, Math.PI * 2);
  ctx.arc(9, rootY - 18, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.arc(-3, rootY - 18, 2, 0, Math.PI * 2);
  ctx.arc(10, rootY - 18, 2, 0, Math.PI * 2);
  ctx.fill();
  // Smile + orange cap
  ctx.strokeStyle = '#14532d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(4, rootY - 8, 6, 0.2, Math.PI - 0.6);
  ctx.stroke();
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.ellipse(2, rootY - 23, 9, 4, 0, Math.PI, 0);
  ctx.fill();
}
