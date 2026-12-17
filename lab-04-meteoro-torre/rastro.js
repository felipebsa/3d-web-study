// Rastro do meteoro: um pool fixo de partículas (THREE.Points) que nascem no meteoro, esfriam e somem.
// main.js adiciona o rastro à cena; loop.js chama atualizarRastro() a cada quadro.
// Não acessa o estado: recebe o delta, a posição do meteoro e se deve soltar partículas.

import * as THREE from 'three';
import { pegarSprite } from './particulas.js';

// ===== Ajuste aqui =====
// Minimalista: uma linha fina de brasas, não uma labareda
const TAMANHO_POOL = 200; // máximo de partículas vivas ao mesmo tempo; nunca se cria outra além destas
const PARTICULAS_POR_SEGUNDO = 180; // ritmo de nascimento; vida × ritmo precisa caber no pool
const VIDA_PARTICULA = 0.8; // segundos até uma partícula sumir; curta deixa o rastro curto
const TAMANHO_PARTICULA = 0.5; // em unidades do mundo (com sizeAttenuation, encolhe com a distância)
const ESPALHAMENTO = 0.1; // raio em volta do centro do meteoro onde a partícula nasce; pequeno = linha fina
const VELOCIDADE_ALEATORIA = 0.15; // unidades por segundo em direção sorteada: quase não abre
const SUBIDA = 0.15; // unidades por segundo para cima: só um pouco, para não virar chama com ele parado
const COR_QUENTE = new THREE.Color(0xffc070); // ao nascer: laranja claro, sem estourar em branco
const COR_FRIA = new THREE.Color(0x8a1a06); // no fim da vida: vermelho escuro, antes de apagar

// Tudo alocado uma vez aqui. Por quadro só se reescrevem números nestes arrays:
// nenhum objeto novo, nada para o coletor de lixo recolher no meio da animação.
const posicoes = new Float32Array(TAMANHO_POOL * 3);
const cores = new Float32Array(TAMANHO_POOL * 3); // preto = invisível, porque a mistura é aditiva
const velocidades = new Float32Array(TAMANHO_POOL * 3);
const idades = new Float32Array(TAMANHO_POOL).fill(VIDA_PARTICULA); // começa tudo "morto"

const geometria = new THREE.BufferGeometry();
const atributoPosicao = new THREE.BufferAttribute(posicoes, 3).setUsage(THREE.DynamicDrawUsage);
const atributoCor = new THREE.BufferAttribute(cores, 3).setUsage(THREE.DynamicDrawUsage);
geometria.setAttribute('position', atributoPosicao);
geometria.setAttribute('color', atributoCor);

export const rastro = new THREE.Points(
  geometria,
  new THREE.PointsMaterial({
    size: TAMANHO_PARTICULA,
    map: pegarSprite(),
    vertexColors: true,
    // Aditiva: partículas sobrepostas somam luz e ficam mais claras, como fogo de verdade.
    // De quebra, uma partícula preta não soma nada, então "apagar" é só zerar a cor.
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false, // senão uma partícula esconde as de trás e aparecem quadrados escuros
    // Sem névoa: a névoa pinta até partícula preta (morta) com a cor dela; quando ela fica vermelha
    // no impacto, as mortas viravam uma mancha no céu. Partícula aditiva não precisa de névoa.
    fog: false,
  })
);
// As posições mudam todo quadro e a caixa de contorno calculada no início ficaria errada:
// o three poderia achar que o rastro saiu da tela e parar de desenhá-lo
rastro.frustumCulled = false;

let proxima = 0; // índice da próxima partícula a reciclar: o pool gira em círculo, sempre na mais velha
let acumulado = 0; // fração de partícula que sobrou do quadro anterior
const posicaoAnterior = new THREE.Vector3();
let temAnterior = false;
const pontoNascimento = new THREE.Vector3(); // reaproveitado, pelo mesmo motivo dos arrays

function nascer(indice, origem, idadeInicial) {
  const i3 = indice * 3;
  posicoes[i3] = origem.x + (Math.random() * 2 - 1) * ESPALHAMENTO;
  posicoes[i3 + 1] = origem.y + (Math.random() * 2 - 1) * ESPALHAMENTO;
  posicoes[i3 + 2] = origem.z + (Math.random() * 2 - 1) * ESPALHAMENTO;
  velocidades[i3] = (Math.random() * 2 - 1) * VELOCIDADE_ALEATORIA;
  velocidades[i3 + 1] = (Math.random() * 2 - 1) * VELOCIDADE_ALEATORIA + SUBIDA;
  velocidades[i3 + 2] = (Math.random() * 2 - 1) * VELOCIDADE_ALEATORIA;
  idades[indice] = idadeInicial;
}

// emitindo = false para de criar partículas (o meteoro explodiu); as que já existem terminam a vida
export function atualizarRastro(delta, posicaoMeteoro, emitindo) {
  if (!temAnterior) {
    posicaoAnterior.copy(posicaoMeteoro);
    temAnterior = true;
  }

  // Quantas nascem neste quadro depende do tempo, não da taxa de quadros: 60 ou 144 Hz dão o mesmo rastro
  acumulado += emitindo ? PARTICULAS_POR_SEGUNDO * delta : 0;
  const quantas = Math.min(Math.floor(acumulado), TAMANHO_POOL);
  acumulado -= Math.floor(acumulado);

  for (let n = 0; n < quantas; n++) {
    // Espalha as novas no caminho entre a posição anterior e a atual.
    // Num scroll rápido o meteoro pula vários metros num quadro; sem isso o rastro sairia em bolos.
    const t = (n + 1) / quantas;
    pontoNascimento.lerpVectors(posicaoAnterior, posicaoMeteoro, t);
    // as que nasceram "antes" no caminho já começam um pouco mais velhas
    nascer(proxima, pontoNascimento, (1 - t) * delta);
    proxima = (proxima + 1) % TAMANHO_POOL;
  }
  posicaoAnterior.copy(posicaoMeteoro);

  let vivas = 0;
  for (let i = 0; i < TAMANHO_POOL; i++) {
    const i3 = i * 3;
    if (idades[i] >= VIDA_PARTICULA) {
      // morta: cor preta basta para sumir (mistura aditiva); a posição nem importa
      cores[i3] = cores[i3 + 1] = cores[i3 + 2] = 0;
      continue;
    }
    idades[i] += delta;
    posicoes[i3] += velocidades[i3] * delta;
    posicoes[i3 + 1] += velocidades[i3 + 1] * delta;
    posicoes[i3 + 2] += velocidades[i3 + 2] * delta;

    // Esfria de amarelo para vermelho e, ao mesmo tempo, perde brilho até o preto
    const vida = Math.min(idades[i] / VIDA_PARTICULA, 1); // 0 ao nascer, 1 ao morrer
    const brilho = 1 - vida;
    cores[i3] = (COR_QUENTE.r + (COR_FRIA.r - COR_QUENTE.r) * vida) * brilho;
    cores[i3 + 1] = (COR_QUENTE.g + (COR_FRIA.g - COR_QUENTE.g) * vida) * brilho;
    cores[i3 + 2] = (COR_QUENTE.b + (COR_FRIA.b - COR_QUENTE.b) * vida) * brilho;
    vivas++;
  }

  // Sem nenhuma viva, esconde o objeto e não envia nada: poupa o upload dos arrays e o draw call
  // em todo o tempo em que não há partículas (depois que o meteoro explode)
  rastro.visible = vivas > 0;
  if (vivas === 0) return;

  // avisa o three que os números mudaram e precisam ir de novo para a placa de vídeo
  atributoPosicao.needsUpdate = true;
  atributoCor.needsUpdate = true;
}
