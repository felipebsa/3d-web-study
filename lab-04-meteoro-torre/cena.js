// Cena, câmera e renderizador, inclusive o ajuste ao redimensionar; cria o canvas dentro de #cena.
// main.js adiciona objetos e luzes à cena; loop.js usa os três para desenhar e chama tremerCamera().

import * as THREE from 'three';

// ===== Ajuste aqui =====
export const COR_NOITE = 0x05070d; // fundo e névoa; o chão (chao.js) escurece até ela
const NEVOA_INICIO = 25; // a partir daqui as coisas começam a sumir no escuro
const NEVOA_FIM = 130; // daqui em diante só se vê a cor da noite; longe o bastante para o meteoro aparecer já no início da queda
const CAMPO_DE_VISAO = 55; // graus na vertical
const POSICAO_CAMERA = new THREE.Vector3(5, 3, 21); // baixa, como quem olha a torre do chão
const ALVO_CAMERA = new THREE.Vector3(-3, 9, 0); // à esquerda do topo, para caber o meteoro chegando
const LIMITE_PIXEL_RATIO = 2; // acima disso o custo cresce e a diferença quase não se vê

// Pilar: CENA
export const scene = new THREE.Scene();
scene.background = new THREE.Color(COR_NOITE);
// a névoa com a cor do fundo apaga a borda do chão e dá sensação de distância ao meteoro
scene.fog = new THREE.Fog(COR_NOITE, NEVOA_INICIO, NEVOA_FIM);

// Pilar: CÂMERA (fixa: só o meteoro se move; o tremor do impacto é a única exceção)
export const camera = new THREE.PerspectiveCamera(CAMPO_DE_VISAO, document.documentElement.clientWidth / window.innerHeight, 0.1, 200);
camera.position.copy(POSICAO_CAMERA);
camera.lookAt(ALVO_CAMERA);

// Pilar: RENDERIZADOR (cria o canvas e o coloca dentro da página)
export const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, LIMITE_PIXEL_RATIO));
// clientWidth desconta a barra de rolagem
renderer.setSize(document.documentElement.clientWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // SOMBRA 1/3: o renderizador calcula sombras
document.querySelector('#cena').appendChild(renderer.domElement);

// Pilares: CÂMERA e RENDERIZADOR (se ajustam ao novo tamanho da janela)
window.addEventListener('resize', () => {
  const largura = document.documentElement.clientWidth;
  camera.aspect = largura / window.innerHeight;
  camera.updateProjectionMatrix();
  // a janela pode ter mudado de monitor, e com ele o devicePixelRatio
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, LIMITE_PIXEL_RATIO));
  renderer.setSize(largura, window.innerHeight);
});

// Tremor: recoloca a câmera em volta da posição fixa a cada quadro, com um desvio sorteado.
// Partir sempre de POSICAO_CAMERA (e não somar ao quadro anterior) garante que, com amplitude 0,
// ela volta exatamente ao lugar, sem ir derivando.
export function tremerCamera(amplitude) {
  camera.position.set(
    POSICAO_CAMERA.x + (Math.random() * 2 - 1) * amplitude,
    POSICAO_CAMERA.y + (Math.random() * 2 - 1) * amplitude,
    POSICAO_CAMERA.z + (Math.random() * 2 - 1) * amplitude
  );
  // o alvo fica parado, então o desvio também gira um pouco a imagem: parece mais um solavanco
  camera.lookAt(ALVO_CAMERA);
}
