import * as THREE from 'three';

// Pilar: CENA (o fundo creme deixa o cubo visível)
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xfffdd0);

// Pilar: CENA (o cubo; sem luz, o MeshStandardMaterial aparece preto e no basic ele ignora a luz por isso aparece a cor)
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0x9b9b3b })
);
scene.add(cube);

// Pilar: CÂMERA (perspectiva, afastada do cubo no eixo Z)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 3;

// Pilar: RENDERIZADOR (cria o canvas e o coloca dentro da página)
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Pilar: LOOP (delta = segundos desde o último quadro, então a velocidade não depende do FPS)
const timer = new THREE.Timer();
renderer.setAnimationLoop((timestamp) => {
  timer.update(timestamp);
  const delta = timer.getDelta();
  cube.rotation.x += delta * 0.5; // radianos por segundo
  cube.rotation.y += delta;
  renderer.render(scene, camera);
});

// Pilares: CÂMERA e RENDERIZADOR (se ajustam ao novo tamanho da janela)
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
