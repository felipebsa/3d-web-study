// Luzes gerais da cena (noite e lua) e as teclas A e D, que as ligam e desligam.
// A luz laranja do meteoro fica em meteoro.js, porque anda com ele.
// main.js as adiciona à cena; não lê nem escreve o estado.

import * as THREE from 'three';

// ===== Ajuste aqui =====
const COR_AMBIENTE = 0x6677aa; // azulada: o que sobra de luz numa noite sem lua cheia
const INTENSIDADE_AMBIENTE = 0.4; // baixa, para a torre continuar uma silhueta
const COR_LUA = 0x9fb4ff;
const INTENSIDADE_LUA = 0.8; // só o bastante para recortar a torre e o chão
const POSICAO_LUA = new THREE.Vector3(-12, 20, 14); // à frente e à esquerda: a câmera vê o lado iluminado, e o relevo do meteoro aparece
const TAMANHO_MAPA_SOMBRA = 2048; // potência de 2; a cena é maior que a do lab-03, então precisa de mais
const BIAS_SOMBRA = -0.0005; // corrige listras na superfície; negativo demais descola a sombra
const ALCANCE_SOMBRA = 20; // meia largura da caixa onde a lua calcula sombra; precisa cobrir a torre e a sombra dela

// Pilar: LUZ
export const ambientLight = new THREE.AmbientLight(COR_AMBIENTE, INTENSIDADE_AMBIENTE);

export const directionalLight = new THREE.DirectionalLight(COR_LUA, INTENSIDADE_LUA);
directionalLight.position.copy(POSICAO_LUA);
// É a única luz que projeta sombra: cada luz com sombra é mais uma passada de render por quadro
directionalLight.castShadow = true; // SOMBRA 2/3: a luz projeta sombra
directionalLight.shadow.mapSize.set(TAMANHO_MAPA_SOMBRA, TAMANHO_MAPA_SOMBRA);
directionalLight.shadow.bias = BIAS_SOMBRA;
// a caixa padrão (±5) é menor que a torre de 8 unidades: a sombra sairia cortada
const caixa = directionalLight.shadow.camera;
caixa.left = -ALCANCE_SOMBRA;
caixa.right = ALCANCE_SOMBRA;
caixa.top = ALCANCE_SOMBRA;
caixa.bottom = -ALCANCE_SOMBRA;
caixa.far = 80;

// Teclas: A = ambiente, D = direcional (lua)
window.addEventListener('keydown', (event) => {
  if (event.repeat) return;
  if (event.code === 'KeyA') ambientLight.visible = !ambientLight.visible;
  if (event.code === 'KeyD') directionalLight.visible = !directionalLight.visible;
});
