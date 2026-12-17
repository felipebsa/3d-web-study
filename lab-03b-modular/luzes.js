// Luzes da cena e as teclas A e D, que as ligam e desligam.
// main.js as adiciona à cena; não lê nem escreve o estado.

import * as THREE from 'three';

const INTENSIDADE_AMBIENTE = 0.5; // luz que vem de todo lado: clareia a sombra
const INTENSIDADE_DIRECIONAL = 2.5; // "sol": dá volume e projeta a sombra
const POSICAO_DIRECIONAL = new THREE.Vector3(3, 5, 2); // x, y, z (ela aponta para a origem)
const TAMANHO_MAPA_SOMBRA = 1024; // potência de 2; maior = sombra mais nítida e mais pesada
const BIAS_SOMBRA = -0.00005; // corrige listras na superfície; negativo demais descola a sombra

// Pilar: LUZ
export const ambientLight = new THREE.AmbientLight(0xffffff, INTENSIDADE_AMBIENTE);

export const directionalLight = new THREE.DirectionalLight(0xffffff, INTENSIDADE_DIRECIONAL);
directionalLight.position.copy(POSICAO_DIRECIONAL);
directionalLight.castShadow = true; // SOMBRA 2/3: a luz projeta sombra
directionalLight.shadow.mapSize.set(TAMANHO_MAPA_SOMBRA, TAMANHO_MAPA_SOMBRA);
directionalLight.shadow.bias = BIAS_SOMBRA;

// Teclas: A = ambiente, D = direcional
window.addEventListener('keydown', (event) => {
  if (event.repeat) return;
  if (event.code === 'KeyA') ambientLight.visible = !ambientLight.visible;
  if (event.code === 'KeyD') directionalLight.visible = !directionalLight.visible;
});
