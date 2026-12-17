// Faíscas do impacto: um pool fixo de partículas lançadas de uma vez, que caem com gravidade e quicam no chão.
// impacto.js põe as faíscas no grupo dele e chama soltarFaiscas() e atualizarFaiscas().
// Não acessa o estado.

import * as THREE from 'three';
import { pegarSprite } from './particulas.js';

// ===== Ajuste aqui =====
const TAMANHO_POOL = 1500; // máximo de faíscas vivas; um segundo impacto recicla as mais velhas
const FAISCAS_POR_IMPACTO = 1200; // exagerado de propósito
const VELOCIDADE_MIN = 6; // unidades por segundo ao sair do impacto
const VELOCIDADE_MAX = 26;
const VIDA_MIN = 1.0; // segundos; cada faísca sorteia a sua entre MIN e MAX, para não sumirem todas juntas
const VIDA_MAX = 2.6;
const GRAVIDADE = 18; // unidades por segundo²; acima dos 9,8 reais, porque na escala da cena a queda parecia lenta
const QUIQUE = 0.35; // quanto da velocidade vertical sobra ao bater no chão
const ATRITO_CHAO = 0.6; // quanto da velocidade horizontal sobra a cada quique
const TAMANHO_FAISCA = 0.7;
const COR_QUENTE = new THREE.Color(0xfff1c4); // quase branca ao sair
const COR_FRIA = new THREE.Color(0xff3a0a); // vermelho-laranja antes de apagar

// Mesmo esquema do rastro: tudo alocado uma vez; por quadro só números mudam
const posicoes = new Float32Array(TAMANHO_POOL * 3);
const cores = new Float32Array(TAMANHO_POOL * 3);
const velocidades = new Float32Array(TAMANHO_POOL * 3);
const idades = new Float32Array(TAMANHO_POOL);
const vidas = new Float32Array(TAMANHO_POOL).fill(1);
idades.fill(1); // idade >= vida = morta

const geometria = new THREE.BufferGeometry();
const atributoPosicao = new THREE.BufferAttribute(posicoes, 3).setUsage(THREE.DynamicDrawUsage);
const atributoCor = new THREE.BufferAttribute(cores, 3).setUsage(THREE.DynamicDrawUsage);
geometria.setAttribute('position', atributoPosicao);
geometria.setAttribute('color', atributoCor);

export const faiscas = new THREE.Points(
  geometria,
  new THREE.PointsMaterial({
    size: TAMANHO_FAISCA,
    map: pegarSprite(),
    vertexColors: true,
    blending: THREE.AdditiveBlending, // como no rastro: somam luz, e preto = invisível
    transparent: true,
    depthWrite: false,
    // Sem névoa: a névoa pinta até partícula preta (morta) com a cor dela; quando ela fica vermelha
    // no impacto, as mortas viravam uma mancha no céu. Partícula aditiva não precisa de névoa.
    fog: false,
  })
);
faiscas.frustumCulled = false; // as posições mudam todo quadro; a caixa inicial não vale

let proxima = 0; // o pool gira em círculo, reciclando a mais velha

export function soltarFaiscas(origem) {
  for (let n = 0; n < FAISCAS_POR_IMPACTO; n++) {
    const i = proxima;
    proxima = (proxima + 1) % TAMANHO_POOL;
    const i3 = i * 3;

    // Direção sorteada só no hemisfério de cima: faísca que nasce indo para baixo
    // bateria no chão no mesmo quadro e não seria vista
    const angulo = Math.random() * Math.PI * 2;
    const subida = Math.random(); // 0 = rente ao chão, 1 = para cima
    const horizontal = Math.sqrt(1 - subida * subida);
    const velocidade = VELOCIDADE_MIN + Math.random() * (VELOCIDADE_MAX - VELOCIDADE_MIN);

    posicoes[i3] = origem.x;
    posicoes[i3 + 1] = Math.max(origem.y, 0.05);
    posicoes[i3 + 2] = origem.z;
    velocidades[i3] = Math.cos(angulo) * horizontal * velocidade;
    velocidades[i3 + 1] = subida * velocidade;
    velocidades[i3 + 2] = Math.sin(angulo) * horizontal * velocidade;
    idades[i] = 0;
    vidas[i] = VIDA_MIN + Math.random() * (VIDA_MAX - VIDA_MIN);
  }
}

export function atualizarFaiscas(delta) {
  let vivas = 0;
  for (let i = 0; i < TAMANHO_POOL; i++) {
    const i3 = i * 3;
    if (idades[i] >= vidas[i]) {
      cores[i3] = cores[i3 + 1] = cores[i3 + 2] = 0;
      continue;
    }
    idades[i] += delta;

    velocidades[i3 + 1] -= GRAVIDADE * delta;
    posicoes[i3] += velocidades[i3] * delta;
    posicoes[i3 + 1] += velocidades[i3 + 1] * delta;
    posicoes[i3 + 2] += velocidades[i3 + 2] * delta;

    // Bateu no chão: volta para a superfície e quica mais fraco, perdendo velocidade para os lados
    if (posicoes[i3 + 1] < 0) {
      posicoes[i3 + 1] = 0;
      velocidades[i3 + 1] *= -QUIQUE;
      velocidades[i3] *= ATRITO_CHAO;
      velocidades[i3 + 2] *= ATRITO_CHAO;
    }

    const vida = Math.min(idades[i] / vidas[i], 1);
    const brilho = 1 - vida;
    cores[i3] = (COR_QUENTE.r + (COR_FRIA.r - COR_QUENTE.r) * vida) * brilho;
    cores[i3 + 1] = (COR_QUENTE.g + (COR_FRIA.g - COR_QUENTE.g) * vida) * brilho;
    cores[i3 + 2] = (COR_QUENTE.b + (COR_FRIA.b - COR_QUENTE.b) * vida) * brilho;
    vivas++;
  }

  // Sem nenhuma viva, esconde o objeto e não envia nada: poupa o upload dos arrays e o draw call
  // em todo o tempo em que não há partículas (a maior parte do tempo, no caso das faíscas)
  faiscas.visible = vivas > 0;
  if (vivas === 0) return;

  // avisa o three que os números mudaram e precisam ir de novo para a placa de vídeo
  atributoPosicao.needsUpdate = true;
  atributoCor.needsUpdate = true;
}
