// Cena, câmera e renderizador, inclusive o ajuste ao redimensionar; cria o canvas dentro de #cena.
// main.js adiciona objetos e luzes à cena; loop.js usa os três para desenhar.

import * as THREE from 'three';

export const CREME = 0xfffdd0; // paleta do lab-01; o chão (objetos.js) usa a mesma cor do fundo

// Pilar: CENA
export const scene = new THREE.Scene();
scene.background = new THREE.Color(CREME);

// Pilar: CÂMERA (um pouco acima, olhando para o meio da descida)
export const camera = new THREE.PerspectiveCamera(75, document.documentElement.clientWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 2, 4);
camera.lookAt(0, 0.8, 0);

// Pilar: RENDERIZADOR (cria o canvas e o coloca dentro da página)
export const renderer = new THREE.WebGLRenderer({ antialias: true });
// clientWidth desconta a barra de rolagem
renderer.setSize(document.documentElement.clientWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // SOMBRA 1/3: o renderizador calcula sombras
document.querySelector('#cena').appendChild(renderer.domElement);

// Pilares: CÂMERA e RENDERIZADOR (se ajustam ao novo tamanho da janela)
window.addEventListener('resize', () => {
  const largura = document.documentElement.clientWidth;
  camera.aspect = largura / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(largura, window.innerHeight);
});
