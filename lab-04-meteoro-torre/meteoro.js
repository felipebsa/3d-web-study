// O meteoro: grupo com a luz laranja, modelo carregado depois, posição pelo progresso e giro pelo tempo.
// main.js adiciona o grupo à cena e chama carregarMeteoro(); loop.js chama posicionarMeteoro(), girarMeteoro(),
// mostrarMeteoro() e aplicarFlash(). Não acessa o estado: recebe tudo como argumento.

import * as THREE from 'three';
import { carregador } from './carregador.js';

// ===== Ajuste aqui =====
const TAMANHO_METEORO = 1; // o modelo vem com altura ~1
const ARQUIVO_METEORO = './assets/meteoro-otimizado.glb';

// Brasa: a mesma cor no emissivo e na luz, para o brilho da pedra e a luz na torre combinarem
const COR_BRASA = 0xff6a1a;
// Baixa de propósito: o emissivo não depende de luz, então se for forte cobre o relevo do normal map
const INTENSIDADE_EMISSIVO = 0.35;
// em candelas; com decaimento físico, precisa ser alta para chegar à torre, que fica a ~12 unidades do ponto de queda
const INTENSIDADE_LUZ_METEORO = 200;
const ALCANCE_LUZ_METEORO = 40; // além disso a luz não calcula nada: economiza nos objetos distantes

// Flash do impacto: quantas vezes a luz e o brilho crescem no pico (com flash = 1)
const MULTIPLICADOR_FLASH_LUZ = 40; // exagerado: no pico estoura a torre e o chão de laranja
const MULTIPLICADOR_FLASH_ALCANCE = 5; // o alcance cresce junto, para o clarão chegar à cena inteira
const MULTIPLICADOR_FLASH_EMISSIVO = 6;

// Trajetória: do alto e da esquerda até o chão atrás da torre.
// Cair atrás (z negativo, longe da câmera) faz a torre virar silhueta contra o brilho do impacto.
const POSICAO_INICIAL = new THREE.Vector3(-34, 32, -30);
// um pouco à esquerda da torre, para o meteoro não sumir atrás dela no fim da queda;
// o centro fica meio tamanho acima do chão: assim ele encosta, não afunda
const POSICAO_FINAL = new THREE.Vector3(-9, TAMANHO_METEORO / 2, -12);

const VELOCIDADE_GIRO = new THREE.Vector3(0.3, 0.5, 0.2); // radianos por segundo em cada eixo; devagar

// Grupo externo: só posição. Ele existe antes do modelo, e a luz é filha dele,
// então o meteoro já "anda" e ilumina mesmo antes do arquivo chegar.
export const meteoro = new THREE.Group();

// Grupo interno: só giro. Separado para a rotação não se misturar com a trajetória.
const corpo = new THREE.Group();
corpo.scale.setScalar(TAMANHO_METEORO);
meteoro.add(corpo);

const luzMeteoro = new THREE.PointLight(COR_BRASA, INTENSIDADE_LUZ_METEORO, ALCANCE_LUZ_METEORO);
// Sombra numa PointLight custa 6 renders por quadro (um por face de cubo); só a lua projeta
luzMeteoro.castShadow = false;
meteoro.add(luzMeteoro);

// Materiais do modelo, guardados no carregamento para o flash mexer no emissivo sem procurar a cada quadro
const materiais = [];

export async function carregarMeteoro() {
  try {
    const gltf = await carregador.loadAsync(ARQUIVO_METEORO);
    gltf.scene.traverse((filho) => {
      if (!filho.isMesh) return;
      const material = filho.material;
      // Sem normal map o meteoro vira uma bola lisa; melhor avisar alto do que seguir sem relevo
      if (!material.normalMap) {
        console.warn('[meteoro] o modelo chegou sem normal map: a pedra vai aparecer lisa');
      }
      // O glTF exige TANGENT com 4 componentes (o 4º diz a orientação). Tangente fora disso
      // estraga o normal map: a luz some e a pedra fica escura. Só avisa; a correção é no arquivo.
      const tangente = filho.geometry.attributes.tangent;
      if (tangente && tangente.itemSize !== 4) {
        console.warn(`[meteoro] TANGENT com ${tangente.itemSize} componentes (o glTF pede 4): o normal map vai sair escuro`);
      }
      // As rachaduras não existem no modelo: o brilho vem daqui
      material.emissive.set(COR_BRASA);
      material.emissiveIntensity = INTENSIDADE_EMISSIVO;
      materiais.push(material);
      filho.castShadow = true; // SOMBRA 3/3: o meteoro projeta sombra da lua na torre
    });
    corpo.add(gltf.scene);
  } catch (erro) {
    // Um erro de EXT_texture_webp ou de WebP aparece aqui; fica visível no console de propósito
    console.error(`[meteoro] não carregou ${ARQUIVO_METEORO}:`, erro);
  }
}

// Posição só em função do progresso: rolar para trás devolve o meteoro ao mesmo lugar
export function posicionarMeteoro(p) {
  meteoro.position.lerpVectors(POSICAO_INICIAL, POSICAO_FINAL, p);
}

// Giro em função do tempo: continua mesmo com o scroll parado, como uma pedra solta no ar
export function girarMeteoro(delta) {
  corpo.rotation.x += VELOCIDADE_GIRO.x * delta;
  corpo.rotation.y += VELOCIDADE_GIRO.y * delta;
  corpo.rotation.z += VELOCIDADE_GIRO.z * delta;
}

// Esconde só a pedra: a luz fica, e depois do impacto vira a brasa acesa no chão
export function mostrarMeteoro(visivel) {
  corpo.visible = visivel;
}

// flash vai de 0 (normal) a 1 (pico do impacto); impacto.js calcula a curva
export function aplicarFlash(flash) {
  luzMeteoro.intensity = INTENSIDADE_LUZ_METEORO * (1 + flash * MULTIPLICADOR_FLASH_LUZ);
  luzMeteoro.distance = ALCANCE_LUZ_METEORO * (1 + flash * MULTIPLICADOR_FLASH_ALCANCE);
  for (const material of materiais) {
    material.emissiveIntensity = INTENSIDADE_EMISSIVO * (1 + flash * MULTIPLICADOR_FLASH_EMISSIVO);
  }
}
