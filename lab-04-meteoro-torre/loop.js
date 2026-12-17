// Loop de renderização: a cada quadro lê o estado, move o meteoro, roda rastro e impacto, aplica os efeitos e desenha.
// Só lê o estado; repassa o que cada módulo precisa como argumento.

import * as THREE from 'three';
import { scene, camera, renderer, tremerCamera } from './cena.js';
import { estado } from './estado.js';
import { meteoro, posicionarMeteoro, girarMeteoro, mostrarMeteoro, aplicarFlash } from './meteoro.js';
import { atualizarRastro } from './rastro.js';
import { dispararImpacto, atualizarImpacto } from './impacto.js';
import { atualizarCeu } from './ceu.js';
import { aplicarContorno } from './torre.js';

export function iniciarLoop() {
  const textoProgresso = document.querySelector('#progresso');

  // Timer em vez de Clock: com connect(document) ele zera a contagem quando a aba volta
  // a ficar visível, então o primeiro quadro não recebe um delta de vários segundos
  const timer = new THREE.Timer();
  timer.connect(document);

  // Último contador de impactos que o loop já atendeu. Fica aqui, e não no estado,
  // porque o loop não escreve no estado: ele só nota quando o número mudou.
  let impactosAtendidos = estado.contadorImpactos;

  // Pilar: LOOP (a posição depende do scroll; giro, rastro e impacto dependem do tempo)
  renderer.setAnimationLoop((agora) => {
    timer.update(agora);
    const delta = timer.getDelta(); // segundos desde o quadro anterior

    // (2) O LOOP LÊ o estado, a cada quadro
    const p = estado.progresso;
    const explodiu = estado.impactoDisparado; // true enquanto o scroll está no fim

    posicionarMeteoro(p);
    girarMeteoro(delta);
    mostrarMeteoro(!explodiu); // no fim do scroll a pedra virou explosão; rolando de volta, ela reaparece

    if (estado.contadorImpactos !== impactosAtendidos) {
      impactosAtendidos = estado.contadorImpactos;
      dispararImpacto(meteoro.position);
    }

    // depois de posicionar, para as partículas nascerem onde o meteoro está neste quadro
    atualizarRastro(delta, meteoro.position, !explodiu);

    const efeitos = atualizarImpacto(delta, explodiu);
    aplicarFlash(efeitos.flash);
    tremerCamera(efeitos.tremor);
    atualizarCeu(efeitos.vermelho, efeitos.flash);
    aplicarContorno(efeitos.flash, efeitos.vermelho);

    textoProgresso.textContent = `progresso: ${p.toFixed(2)}`;

    // (3) O RENDERIZADOR DESENHA o quadro
    renderer.render(scene, camera);
  });
}
