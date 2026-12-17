// Ponto de entrada: só liga os módulos.
// Não lê nem escreve o estado.

import { scene } from './cena.js';
import { ambientLight, directionalLight } from './luzes.js';
import { ceu } from './ceu.js';
import { chao } from './chao.js';
import { torre, carregarTorre } from './torre.js';
import { meteoro, carregarMeteoro } from './meteoro.js';
import { rastro } from './rastro.js';
import { efeitosImpacto } from './impacto.js';
import { iniciarScroll } from './scroll.js';
import { iniciarLoop } from './loop.js';

// o rastro e o impacto ficam na cena, não dentro do meteoro: as partículas ficam para trás no mundo enquanto ele anda
scene.add(ceu, chao, torre, meteoro, rastro, efeitosImpacto, ambientLight, directionalLight);

// Sem await: o loop começa já, e cada modelo aparece dentro do seu grupo quando chegar
carregarTorre();
carregarMeteoro();

iniciarScroll();
iniciarLoop();
