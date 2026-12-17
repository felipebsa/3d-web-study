// Céu: uma cúpula em volta da cena onde o vermelho escarlate sobe de baixo para cima depois do impacto.
// A torre fica na frente da cúpula, então continua visível como silhueta escura contra o vermelho.
// main.js adiciona a cúpula à cena; loop.js chama atualizarCeu(). Não acessa o estado.

import * as THREE from 'three';
import { scene, renderer, COR_NOITE } from './cena.js';

// ===== Ajuste aqui =====
const RAIO_CUPULA = 150; // precisa caber antes do "far" da câmera (200) e envolver tudo
const COR_ESCARLATE = 0xff2400; // embaixo, onde o vermelho nasce
const COR_ESCARLATE_TOPO = 0x8a0a00; // em cima, mais escuro: dá profundidade ao céu
const SUAVIDADE_FRENTE = 0.25; // altura da borda borrada do vermelho, em fração da tela
const COR_FLASH_CEU = 0xff8a3a; // o clarão do impacto tinge o céu inteiro
const FORCA_FLASH_CEU = 0.6;
const COR_NEVOA_VERMELHA = 0x3a0600; // a névoa avermelha junto, para o chão distante emendar no céu

// Shader simples: a altura do pixel na TELA (0 embaixo, 1 em cima) decide se ele já ficou vermelho.
// Usar a tela, e não a altura no mundo, faz o vermelho subir da borda de baixo da imagem,
// do jeito que se vê, independente de para onde a câmera aponta.
const material = new THREE.ShaderMaterial({
  uniforms: {
    uNoite: { value: new THREE.Color(COR_NOITE) },
    uEscarlate: { value: new THREE.Color(COR_ESCARLATE) },
    uEscarlateTopo: { value: new THREE.Color(COR_ESCARLATE_TOPO) },
    uCorFlash: { value: new THREE.Color(COR_FLASH_CEU) },
    uNivel: { value: 0 }, // 0 = nada de vermelho, 1 = tela toda
    uFlash: { value: 0 },
    uAlturaTela: { value: 1 }, // em pixels reais do canvas; gl_FragCoord vem nessa unidade
    uSuavidade: { value: SUAVIDADE_FRENTE },
  },
  vertexShader: /* glsl */ `
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 uNoite;
    uniform vec3 uEscarlate;
    uniform vec3 uEscarlateTopo;
    uniform vec3 uCorFlash;
    uniform float uNivel;
    uniform float uFlash;
    uniform float uAlturaTela;
    uniform float uSuavidade;

    void main() {
      float y = gl_FragCoord.y / uAlturaTela;
      // a frente passa um pouco do topo no nível 1, para a borda borrada também sair da tela
      float frente = uNivel * (1.0 + uSuavidade);
      float vermelho = 1.0 - smoothstep(frente - uSuavidade, frente, y);
      vec3 corVermelha = mix(uEscarlate, uEscarlateTopo, y);
      vec3 cor = mix(uNoite, corVermelha, vermelho) + uCorFlash * uFlash;
      gl_FragColor = vec4(cor, 1.0);
      #include <colorspace_fragment>
    }
  `,
  side: THREE.BackSide, // a câmera está dentro da esfera: só as faces de dentro interessam
  depthWrite: false, // é fundo: nunca deve esconder nada
  fog: false,
});

export const ceu = new THREE.Mesh(new THREE.SphereGeometry(RAIO_CUPULA, 32, 16), material);
ceu.renderOrder = -1; // desenhada primeiro, como um fundo

const tamanhoTela = new THREE.Vector2(); // reaproveitado a cada quadro
const corNevoaNoite = new THREE.Color(COR_NOITE);
const corNevoaVermelha = new THREE.Color(COR_NEVOA_VERMELHA);

export function atualizarCeu(nivelVermelho, flash) {
  // lido todo quadro porque muda com resize e com o pixel ratio; é só uma leitura barata
  renderer.getDrawingBufferSize(tamanhoTela);
  material.uniforms.uAlturaTela.value = tamanhoTela.y;
  material.uniforms.uNivel.value = nivelVermelho;
  material.uniforms.uFlash.value = flash * FORCA_FLASH_CEU;
  scene.fog.color.lerpColors(corNevoaNoite, corNevoaVermelha, nivelVermelho);
}
