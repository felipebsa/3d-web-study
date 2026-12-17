// A torre: um grupo que já existe desde o início e recebe o modelo quando ele chega.
// Também tem o contorno de luz que acende no impacto, como um sol nascendo atrás dela.
// main.js adiciona o grupo à cena e chama carregarTorre(); loop.js chama aplicarContorno(). Não acessa o estado.

import * as THREE from 'three';
import { carregador } from './carregador.js';
import { camera } from './cena.js';

// ===== Ajuste aqui =====
const ALTURA_TORRE = 8; // o modelo vem com altura 1
const COR_TORRE = 0x14161d; // quase preta: é uma silhueta contra o céu
const RUGOSIDADE_TORRE = 0.9; // pedra fosca: o brilho laranja espalha em vez de virar um reflexo
const ARQUIVO_TORRE = './assets/torre-otimizada.glb';

// Contorno (rim light): brilho só nas bordas, onde a superfície fica de lado para a câmera.
// É o que se vê numa silhueta com o sol logo atrás: o miolo escuro e a borda acesa.
const COR_CONTORNO = 0xffb060; // laranja-dourado, mais claro que o céu, para destacar a borda
const POTENCIA_CONTORNO = 2.5; // maior = borda mais fina; menor = o brilho invade o meio da torre
const CONTORNO_NO_FLASH = 12; // no pico do estouro
const CONTORNO_DEPOIS = 4; // aceso enquanto o céu estiver vermelho
// De onde vem a "luz de trás": da torre para o ponto do impacto (atrás e à esquerda dela).
// Só as bordas viradas para esse lado acendem; sem isso, nas vigas finas da torre quase tudo
// é "borda" para a câmera, e a torre inteira acendia em vez de ganhar um contorno.
const DIRECAO_SOL = new THREE.Vector3(-0.6, 0.25, -0.75).normalize();

// O grupo existe antes do modelo: a cena pode desenhar e o loop pode rodar
// enquanto o arquivo ainda está chegando, sem checar se ele já existe.
export const torre = new THREE.Group();
torre.scale.setScalar(ALTURA_TORRE); // o modelo é normalizado; o tamanho final é decidido aqui

// Uniforms do contorno criados aqui, fora do shader, para aplicarContorno() mexer neles
// a qualquer momento, até antes de o modelo carregar e de o shader ser compilado
const uniformsContorno = {
  uCorContorno: { value: new THREE.Color(COR_CONTORNO) },
  uPotenciaContorno: { value: POTENCIA_CONTORNO },
  uIntensidadeContorno: { value: 0 },
  uDirSolVista: { value: new THREE.Vector3() }, // DIRECAO_SOL no espaço da câmera, que é o da normal no shader
};

// O modelo não tem textura; o material dele é só um cinza.
// Um material novo dá o controle da silhueta escura (e do contorno) a este arquivo.
const material = new THREE.MeshStandardMaterial({ color: COR_TORRE, roughness: RUGOSIDADE_TORRE });

// Encaixa o contorno no shader padrão em vez de escrever um shader inteiro:
// a torre continua recebendo a lua, a luz do meteoro e a sombra como antes.
material.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, uniformsContorno);
  shader.fragmentShader = shader.fragmentShader
    .replace(
      '#include <common>',
      `#include <common>
      uniform vec3 uCorContorno;
      uniform float uPotenciaContorno;
      uniform float uIntensidadeContorno;
      uniform vec3 uDirSolVista;`
    )
    .replace(
      // depois do emissivo, porque aqui a normal (já com normal map) e a direção da câmera estão prontas
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      // 1 nas bordas (normal de lado para a câmera), 0 de frente: é o efeito fresnel
      float bordaContorno = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
      // só do lado do sol: a borda que aponta para ele acende, a do lado oposto fica escura
      float ladoSol = smoothstep(-0.1, 0.5, dot(normal, uDirSolVista));
      // soma no emissivo: brilha mesmo sem luz batendo, como a borda estourada de uma contraluz
      totalEmissiveRadiance += uCorContorno * pow(bordaContorno, uPotenciaContorno) * ladoSol * uIntensidadeContorno;`
    );
};

export async function carregarTorre() {
  try {
    const gltf = await carregador.loadAsync(ARQUIVO_TORRE);
    gltf.scene.traverse((filho) => {
      if (!filho.isMesh) return;
      filho.material.dispose(); // o cinza original não será usado
      filho.material = material;
      filho.castShadow = true; // SOMBRA 3/3: a torre projeta no chão...
      filho.receiveShadow = true; // ...e recebe a do meteoro quando ele chega perto
    });
    torre.add(gltf.scene);
  } catch (erro) {
    console.error(`[torre] não carregou ${ARQUIVO_TORRE}:`, erro);
  }
}

// flash: o estouro (0 a 1); depois: quanto o céu já ficou vermelho (0 a 1).
// O contorno acompanha o céu, então sobe e desce junto com ele.
export function aplicarContorno(flash, depois) {
  uniformsContorno.uIntensidadeContorno.value = flash * CONTORNO_NO_FLASH + depois * CONTORNO_DEPOIS;
  // a câmera treme no impacto, então a direção na visão dela é recalculada todo quadro
  uniformsContorno.uDirSolVista.value.copy(DIRECAO_SOL).transformDirection(camera.matrixWorldInverse);
}
