import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ===== Ajuste aqui =====
const TAMANHO_DO_SCROLL = 2; // em alturas de tela: quanto se rola para o progresso ir de 0 a 1
const SUAVIZACAO_SCRUB = 0.5; // segundos para o progresso alcançar o scroll (true = sem atraso)
const INTENSIDADE_AMBIENTE = 0.5; // luz que vem de todo lado: clareia a sombra
const INTENSIDADE_DIRECIONAL = 2.5; // "sol": dá volume e projeta a sombra
const POSICAO_DIRECIONAL = new THREE.Vector3(3, 5, 2); // x, y, z (ela aponta para a origem)
const TAMANHO_MAPA_SOMBRA = 1024; // potência de 2; maior = sombra mais nítida e mais pesada
const BIAS_SOMBRA = -0.00005; // corrige listras na superfície; negativo demais descola a sombra

// Paleta do lab-01
const CREME = 0xfffdd0;
const OLIVA = 0x9b9b3b;

const RAIO = 0.6;
const ALTURA_QUEDA = 1.8; // de que altura a esfera desce
const VOLTAS = 1; // giros completos durante a descida

// Pilar: CENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(CREME);

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(RAIO, 32, 16),
  // flatShading mostra as faces; numa esfera lisa e de uma cor só, o giro não aparece
  new THREE.MeshStandardMaterial({ color: OLIVA, flatShading: true })
);
sphere.castShadow = true; // SOMBRA 3/3: os objetos; a esfera projeta...
scene.add(sphere);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(6, 4, 2),
  new THREE.MeshStandardMaterial({ color: CREME })
);
floor.rotation.x = -Math.PI / 2; // o plano nasce em pé; isto o deita
floor.receiveShadow = true; // SOMBRA 3/3: ...e o chão recebe
scene.add(floor);

// Pilar: LUZ
const ambientLight = new THREE.AmbientLight(0xffffff, INTENSIDADE_AMBIENTE);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, INTENSIDADE_DIRECIONAL);
directionalLight.position.copy(POSICAO_DIRECIONAL);
directionalLight.castShadow = true; // SOMBRA 2/3: a luz projeta sombra
directionalLight.shadow.mapSize.set(TAMANHO_MAPA_SOMBRA, TAMANHO_MAPA_SOMBRA);
directionalLight.shadow.bias = BIAS_SOMBRA;
scene.add(directionalLight);

// Pilar: CÂMERA (um pouco acima, olhando para o meio da descida)
const camera = new THREE.PerspectiveCamera(75, document.documentElement.clientWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 2, 4);
camera.lookAt(0, 0.8, 0);

// Pilar: RENDERIZADOR (cria o canvas e o coloca dentro da página)
const renderer = new THREE.WebGLRenderer({ antialias: true });
// clientWidth desconta a barra de rolagem
renderer.setSize(document.documentElement.clientWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // SOMBRA 1/3: o renderizador calcula sombras
document.querySelector('#cena').appendChild(renderer.domElement);

// SCROLL
const estado = { progresso: 0 }; // a ponte entre o GSAP e o three.js

// a página precisa caber a tela inicial mais o trecho de scroll
document.querySelector('#pagina').style.height = `${(TAMANHO_DO_SCROLL + 1) * 100}vh`;

// (1) O SCROLL ESCREVE o progresso: o GSAP leva estado.progresso de 0 a 1
gsap.to(estado, {
  progresso: 1,
  ease: 'none', // progresso proporcional ao scroll
  scrollTrigger: {
    trigger: '#pagina',
    start: 'top top',
    end: 'bottom bottom', // o fim da #pagina encosta no fim da tela
    pin: '#cena', // a cena fica presa na tela
    pinSpacing: false, // sem espaço extra: as seções continuam rolando por cima
    scrub: SUAVIZACAO_SCRUB,
    markers: true,
  },
});

const textoProgresso = document.querySelector('#progresso');

// Pilar: LOOP (a posição depende do scroll, não do tempo)
renderer.setAnimationLoop(() => {
  // (2) O LOOP LÊ o progresso, a cada quadro
  const p = estado.progresso;
  sphere.position.y = RAIO + ALTURA_QUEDA * (1 - p); // em p = 1 a esfera toca o chão
  sphere.rotation.z = -p * Math.PI * 2 * VOLTAS;
  textoProgresso.textContent = `progresso: ${p.toFixed(2)}`;

  // (3) O RENDERIZADOR DESENHA o quadro
  renderer.render(scene, camera);
});

// Teclas: A = ambiente, D = direcional
window.addEventListener('keydown', (event) => {
  if (event.repeat) return;
  if (event.code === 'KeyA') ambientLight.visible = !ambientLight.visible;
  if (event.code === 'KeyD') directionalLight.visible = !directionalLight.visible;
});

// Pilares: CÂMERA e RENDERIZADOR (se ajustam ao novo tamanho da janela)
window.addEventListener('resize', () => {
  const largura = document.documentElement.clientWidth;
  camera.aspect = largura / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(largura, window.innerHeight);
});
