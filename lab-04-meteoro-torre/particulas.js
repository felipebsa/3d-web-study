// O que os dois sistemas de partículas (rastro.js e faiscas.js) têm em comum: o sprite redondo.
// Não acessa o estado.

import * as THREE from 'three';

// ===== Ajuste aqui =====
const RESOLUCAO_SPRITE = 64; // pixels da textura redonda; pequena basta, ela é borrada de propósito

let sprite = null;

// Sprite redondo e borrado, desenhado uma vez num canvas: sem ele cada partícula vira um quadrado.
// Guardado na primeira chamada, para os dois sistemas usarem a mesma textura na placa de vídeo.
export function pegarSprite() {
  if (sprite) return sprite;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = RESOLUCAO_SPRITE;
  const ctx = canvas.getContext('2d');
  const meio = RESOLUCAO_SPRITE / 2;
  const gradiente = ctx.createRadialGradient(meio, meio, 0, meio, meio, meio);
  gradiente.addColorStop(0, 'rgba(255,255,255,1)');
  gradiente.addColorStop(0.4, 'rgba(255,255,255,0.5)');
  gradiente.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, RESOLUCAO_SPRITE, RESOLUCAO_SPRITE);
  sprite = new THREE.CanvasTexture(canvas);
  sprite.colorSpace = THREE.SRGBColorSpace;
  return sprite;
}
