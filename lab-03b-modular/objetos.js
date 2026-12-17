// Esfera e chão, e como a esfera se posiciona para um dado progresso.
// main.js os adiciona à cena; loop.js chama posicionarEsfera(). Não acessa o estado.

import * as THREE from 'three';
import { CREME } from './cena.js';

const OLIVA = 0x9b9b3b; // paleta do lab-01
const RAIO = 0.6;
const ALTURA_QUEDA = 1.8; // de que altura a esfera desce
const VOLTAS = 1; // giros completos durante a descida

export const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(RAIO, 32, 16),
  // flatShading mostra as faces; numa esfera lisa e de uma cor só, o giro não aparece
  new THREE.MeshStandardMaterial({ color: OLIVA, flatShading: true })
);
sphere.castShadow = true; // SOMBRA 3/3: os objetos; a esfera projeta...

export const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(6, 4, 2),
  new THREE.MeshStandardMaterial({ color: CREME })
);
floor.rotation.x = -Math.PI / 2; // o plano nasce em pé; isto o deita
floor.receiveShadow = true; // SOMBRA 3/3: ...e o chão recebe

export function posicionarEsfera(p) {
  sphere.position.y = RAIO + ALTURA_QUEDA * (1 - p); // em p = 1 a esfera toca o chão
  sphere.rotation.z = -p * Math.PI * 2 * VOLTAS;
}
