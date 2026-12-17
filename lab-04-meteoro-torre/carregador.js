// Um único GLTFLoader para o lab inteiro; torre.js e meteoro.js carregam por ele.
// Não acessa o estado.

import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Um só carregador, para não repetir a configuração em cada modelo.
// O EXT_texture_webp (exigido pelo meteoro) já vem embutido no GLTFLoader: não precisa de plugin.
export const carregador = new GLTFLoader();
