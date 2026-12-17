// Scroll: único arquivo que conhece o GSAP e o ScrollTrigger; prende a cena na tela.
// É o único que escreve em estado.progresso.

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { estado } from './estado.js';

gsap.registerPlugin(ScrollTrigger);

// ===== Ajuste aqui =====
const TAMANHO_DO_SCROLL = 2; // em alturas de tela: quanto se rola para o progresso ir de 0 a 1
const SUAVIZACAO_SCRUB = 0.5; // segundos para o progresso alcançar o scroll (true = sem atraso)

export function iniciarScroll() {
  // a página precisa caber a tela inicial mais o trecho de scroll
  document.querySelector('#pagina').style.height = `${(TAMANHO_DO_SCROLL + 1) * 100}vh`;

  // (1) O SCROLL ESCREVE o progresso: o GSAP leva estado.progresso de 0 a 1
  gsap.to(estado, {
    progresso: 1,
    ease: 'none', // progresso proporcional ao scroll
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
}
