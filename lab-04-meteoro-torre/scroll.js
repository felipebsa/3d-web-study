// Scroll: único arquivo que conhece o GSAP e o ScrollTrigger; prende a cena na tela.
// É o único que escreve no estado. Por isso as teclas que mexem no scroll (R) ou no estado (I) moram aqui.

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { estado } from './estado.js';

gsap.registerPlugin(ScrollTrigger);

// ===== Ajuste aqui =====
const TAMANHO_DO_SCROLL = 2; // em alturas de tela: quanto se rola para o progresso ir de 0 a 1
const SUAVIZACAO_SCRUB = 0.5; // segundos para o progresso alcançar o scroll (true = sem atraso)
// Um pouco abaixo de 1: com o scrub, o progresso se aproxima de 1 devagar no fim,
// e esperar o 1 exato atrasaria o impacto em relação ao meteoro tocando o chão
const LIMIAR_IMPACTO = 0.995;

// Liga a flag ao cruzar o limiar subindo e desliga ao voltar abaixo dele.
// Só a subida conta um impacto: ficar parado no fim não dispara de novo.
function conferirImpacto() {
  const noFim = estado.progresso >= LIMIAR_IMPACTO;
  if (noFim && !estado.impactoDisparado) {
    estado.impactoDisparado = true;
    estado.contadorImpactos += 1;
  } else if (!noFim && estado.impactoDisparado) {
    estado.impactoDisparado = false; // rearma para a próxima descida
  }
}

export function iniciarScroll() {
  // a página precisa caber a tela inicial mais o trecho de scroll
  document.querySelector('#pagina').style.height = `${(TAMANHO_DO_SCROLL + 1) * 100}vh`;

  // (1) O SCROLL ESCREVE o progresso: o GSAP leva estado.progresso de 0 a 1
  gsap.to(estado, {
    progresso: 1,
    ease: 'none', // progresso proporcional ao scroll
    // roda logo depois de o GSAP escrever o progresso, então a flag nunca fica atrás dele
    onUpdate: conferirImpacto,
    scrollTrigger: {
      trigger: '#pagina',
      start: 'top top',
      end: 'bottom bottom', // o fim da #pagina encosta no fim da tela
      pin: '#cena', // a cena fica presa na tela
      pinSpacing: false, // sem espaço extra: as seções continuam rolando por cima
      scrub: SUAVIZACAO_SCRUB,
      markers: true,
    },
  });

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    // Tecla R: volta ao topo. Basta mexer no scroll da página; o scrub leva o progresso
    // de volta a 0 sozinho. 'instant' ignora um scroll-behavior: smooth que alguém ponha no CSS.
    if (event.code === 'KeyR') window.scrollTo({ top: 0, behavior: 'instant' });
    // Tecla I: impacto manual, para testar sem rolar. Só soma o contador:
    // a flag continua dizendo apenas se o scroll está no fim.
    if (event.code === 'KeyI') estado.contadorImpactos += 1;
  });
}
