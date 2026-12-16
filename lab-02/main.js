import * as THREE from 'three';

// ===== Ajuste aqui =====
const INTENSIDADE_AMBIENTE = 0.5; // luz que vem de todo lado: clareia a sombra
const INTENSIDADE_DIRECIONAL = 2.5; // "sol": dá volume e projeta a sombra
const POSICAO_DIRECIONAL = new THREE.Vector3(3, 5, 2); // x, y, z (ela aponta para a origem)
const TAMANHO_MAPA_SOMBRA = 1024; // potência de 2; maior = sombra mais nítida e mais pesada
const BIAS_SOMBRA = -0.00005; // corrige listras na superfície; negativo demais descola a sombra

// Paleta do lab-01
const CREME = 0xfffdd0;
const OLIVA = 0x9b9b3b;

const RAIO = 0.6;
const ALTURA_QUIQUE = 1.8; // quanto a esfera sobe
const DURACAO_QUIQUE = 0.8; // segundos entre um toque no chão e o próximo

// Pilar: CENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(CREME);

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(RAIO, 32, 16),
  new THREE.MeshStandardMaterial({ color: OLIVA })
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

// Pilar: CÂMERA (um pouco acima, olhando para o meio do quique)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 2, 4);
camera.lookAt(0, 0.8, 0);

// Pilar: RENDERIZADOR (cria o canvas e o coloca dentro da página)
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // SOMBRA 1/3: o renderizador calcula sombras
document.body.appendChild(renderer.domElement);

// Pilar: LOOP (a posição depende do tempo decorrido, não do FPS)
const timer = new THREE.Timer();
renderer.setAnimationLoop((timestamp) => {
  timer.update(timestamp);
  const fase = (timer.getElapsed() / DURACAO_QUIQUE) % 1; // 0 a 1 em cada quique
  sphere.position.y = RAIO + ALTURA_QUIQUE * 4 * fase * (1 - fase); // parábola, como na gravidade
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
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
