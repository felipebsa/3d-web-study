// Impacto: onda de choque, bola de fogo, faíscas e as curvas de flash, tremor e céu vermelho.
// Tudo aqui anda pelo tempo (delta), não pelo scroll: depois de disparado, o impacto se desenrola sozinho.
// main.js adiciona efeitosImpacto à cena; loop.js chama dispararImpacto() e atualizarImpacto().
// Não acessa o estado: o loop passa o que precisa como argumento.

import * as THREE from 'three';
import { faiscas, soltarFaiscas, atualizarFaiscas } from './faiscas.js';

// ===== Ajuste aqui =====
// Onda de choque: anel deitado no chão que cresce e some
const DURACAO_ANEL = 1.0; // segundos
const RAIO_FINAL_ANEL = 35; // unidades; passa da torre de propósito
const ESPESSURA_ANEL = 0.12; // fração do raio; o anel fica mais grosso conforme cresce
const COR_ANEL = 0xffb347;

// Bola de fogo: esfera que incha e apaga no ponto do impacto
const DURACAO_BOLA = 0.8;
const RAIO_FINAL_BOLA = 7;
const COR_BOLA = 0xffa040;

// Flash: sobe quase na hora e cai devagar (multiplica a luz do meteoro em meteoro.js)
const ATAQUE_FLASH = 0.05; // segundos até o pico; curto = parece estouro
const DECAIMENTO_FLASH = 0.35; // segundos para cair a ~37% do pico

// Tremor de câmera: forte no começo, decai até zero
const DURACAO_TREMOR = 1.0;
const TREMOR_MAXIMO = 0.7; // unidades de deslocamento da câmera no pico

// Céu vermelho: sobe depois do estouro e fica enquanto o scroll estiver no fim
const ATRASO_VERMELHO = 0.15; // segundos depois do impacto; deixa o flash aparecer primeiro
const DURACAO_SUBIDA_VERMELHO = 1.4; // segundos para o vermelho ir do chão ao topo da tela
const DURACAO_DESCIDA_VERMELHO = 0.8; // ao rolar de volta, o vermelho desce mais rápido do que subiu
// Com a tecla I fora do fim do scroll não há "ficar no fim"; o vermelho segura este tempo e desce
const SEGURAR_VERMELHO_TESTE = 3;

// O grupo junta tudo o que o impacto desenha, para o main.js adicionar de uma vez
export const efeitosImpacto = new THREE.Group();

const anel = new THREE.Mesh(
  new THREE.RingGeometry(1 - ESPESSURA_ANEL, 1, 96),
  new THREE.MeshBasicMaterial({
    color: COR_ANEL,
    blending: THREE.AdditiveBlending, // soma luz: no escuro parece energia, não um disco pintado
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false, // a névoa apagaria o anel justo quando ele chega longe
  })
);
anel.rotation.x = -Math.PI / 2; // a geometria nasce em pé, como o chão
anel.visible = false;

const bola = new THREE.Mesh(
  new THREE.SphereGeometry(1, 32, 16),
  new THREE.MeshBasicMaterial({
    color: COR_BOLA,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    fog: false,
  })
);
bola.visible = false;

efeitosImpacto.add(anel, bola, faiscas);

// O que o loop repassa para meteoro.js, cena.js e ceu.js. Um objeto só, reaproveitado a cada quadro.
const efeitos = { flash: 0, tremor: 0, vermelho: 0 };

let tempo = -1; // segundos desde o último impacto; negativo = nenhum impacto ainda

export function dispararImpacto(posicao) {
  tempo = 0;
  // o anel fica rente ao chão mesmo se o impacto for disparado (tecla I) com o meteoro no ar
  anel.position.set(posicao.x, 0.05, posicao.z);
  bola.position.copy(posicao);
  soltarFaiscas(posicao);
}

// t vai de 0 a 1 na animação; devolve o avanço com saída suave (rápido no começo, lento no fim)
function saida(t) {
  return 1 - (1 - t) * (1 - t);
}

// presoNoFim: o scroll está no fim (estado.impactoDisparado), então o céu vermelho deve ficar
export function atualizarImpacto(delta, presoNoFim) {
  atualizarFaiscas(delta); // roda sempre: faíscas de um impacto antigo precisam terminar de cair

  if (tempo < 0) {
    efeitos.flash = 0;
    efeitos.tremor = 0;
    efeitos.vermelho = 0;
    return efeitos;
  }
  tempo += delta;

  // Anel
  const tAnel = tempo / DURACAO_ANEL;
  anel.visible = tAnel < 1;
  if (anel.visible) {
    anel.scale.setScalar(Math.max(saida(tAnel) * RAIO_FINAL_ANEL, 0.01));
    anel.material.opacity = 1 - tAnel;
  }

  // Bola de fogo
  const tBola = tempo / DURACAO_BOLA;
  bola.visible = tBola < 1;
  if (bola.visible) {
    bola.scale.setScalar(Math.max(saida(tBola) * RAIO_FINAL_BOLA, 0.01));
    bola.material.opacity = (1 - tBola) * (1 - tBola); // some mais rápido que cresce
  }

  // Flash: rampa até o pico e queda exponencial (nunca chega a zero exato, mas fica desprezível)
  efeitos.flash = tempo < ATAQUE_FLASH
    ? tempo / ATAQUE_FLASH
    : Math.exp(-(tempo - ATAQUE_FLASH) / DECAIMENTO_FLASH);

  // Tremor: quadrático, para morrer suave em vez de parar de repente
  const restoTremor = Math.max(1 - tempo / DURACAO_TREMOR, 0);
  efeitos.tremor = TREMOR_MAXIMO * restoTremor * restoTremor;

  // Céu vermelho: anda em direção ao alvo numa velocidade fixa, então subir e descer
  // no meio do caminho continua de onde parou, sem saltos
  const segurando = presoNoFim || tempo < SEGURAR_VERMELHO_TESTE;
  const alvo = tempo > ATRASO_VERMELHO && segurando ? 1 : 0;
  if (efeitos.vermelho < alvo) {
    efeitos.vermelho = Math.min(efeitos.vermelho + delta / DURACAO_SUBIDA_VERMELHO, 1);
  } else if (efeitos.vermelho > alvo) {
    efeitos.vermelho = Math.max(efeitos.vermelho - delta / DURACAO_DESCIDA_VERMELHO, 0);
  }

  return efeitos;
}
