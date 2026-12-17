// Loop de renderização: a cada quadro lê estado.progresso, move a esfera, atualiza o texto e desenha.
// Só lê o estado.

import { scene, camera, renderer } from './cena.js';
import { estado } from './estado.js';
import { posicionarEsfera } from './objetos.js';

export function iniciarLoop() {
  const textoProgresso = document.querySelector('#progresso');

  // Pilar: LOOP (a posição depende do scroll, não do tempo)
  renderer.setAnimationLoop(() => {
    // (2) O LOOP LÊ o progresso, a cada quadro
    const p = estado.progresso;
    posicionarEsfera(p);
    textoProgresso.textContent = `progresso: ${p.toFixed(2)}`;

    // (3) O RENDERIZADOR DESENHA o quadro
    renderer.render(scene, camera);
  });
}
