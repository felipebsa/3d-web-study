// O chão da cena.
// main.js o adiciona à cena. Não acessa o estado.

import * as THREE from 'three';

// ===== Ajuste aqui =====
const COR_CHAO = 0x0d1018; // um pouco mais claro que a noite, para a sombra da torre aparecer
const TAMANHO_CHAO = 200; // grande o bastante para a borda sumir na névoa

export const chao = new THREE.Mesh(
  new THREE.PlaneGeometry(TAMANHO_CHAO, TAMANHO_CHAO),
  new THREE.MeshStandardMaterial({ color: COR_CHAO, roughness: 1 })
);
chao.rotation.x = -Math.PI / 2; // o plano nasce em pé; isto o deita
chao.receiveShadow = true; // SOMBRA 3/3: o chão recebe a sombra da torre e do meteoro
