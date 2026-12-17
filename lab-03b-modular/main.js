// Ponto de entrada: só liga os módulos.
// Não lê nem escreve o estado.

import { scene } from './cena.js';
import { ambientLight, directionalLight } from './luzes.js';
import { sphere, floor } from './objetos.js';
import { iniciarScroll } from './scroll.js';
import { iniciarLoop } from './loop.js';

scene.add(sphere, floor, ambientLight, directionalLight);
iniciarScroll();
iniciarLoop();
