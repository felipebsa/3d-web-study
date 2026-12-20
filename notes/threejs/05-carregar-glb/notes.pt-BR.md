# Carregar e otimizar modelos .glb

[English](notes.en.md)

Data: 2026-12-17. Roadmap: Three.js, nível 2, "Carregar um modelo glb", com um pouco de Blender, nível 3, "Otimizar um modelo". Tudo aqui veio do [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.pt-BR.md), que usa dois modelos: um meteoro e uma torre.

## Carregamento assíncrono

O `GLTFLoader` carrega o `.glb` em segundo plano (de forma assíncrona). Isso quer dizer que a linha seguinte do código roda antes de o modelo chegar. Até ele chegar, a variável do modelo fica vazia (`null`).

Se o loop mexer nessa variável antes da hora, dá erro.

Duas soluções:

1. Só iniciar o loop depois que o carregamento terminar.
2. O loop checar, a cada quadro, se o modelo já existe.

Nos labs eu uso a primeira.

## GLTFLoader e o importmap

O `GLTFLoader` não vem no arquivo principal do three.js. Ele fica nos "addons", então o importmap precisa de mais uma entrada, pra `"three/addons/"`. No lab-04:

```json
"three": "./node_modules/three/build/three.module.js",
"three/addons/": "./node_modules/three/examples/jsm/"
```

O básico do importmap está em [Setup: npm, importmap e módulos](../02-setup-npm-modulos/notes.pt-BR.md).

## Os modelos do Meshy

Os dois modelos foram gerados no Meshy e vieram sem material e sem UV:

| Modelo | Triângulos | Tamanho |
|---|---|---|
| Meteoro | 101.452 | 1,74 MB |
| Torre | 37.016 | 0,64 MB |

Depois de reduzir: meteoro com 6.786 triângulos e torre com 10.918.

O meteoro ficou com um normal map, que é um relevo falso: as crateras parecem fundas, mas a geometria não tem esse detalhe. Ele não tem textura de cor, então as rachaduras laranja que eu queria não existem no arquivo. As opções pra elas estão em [Efeitos do lab-04](../06-efeitos-lab-04/notes.pt-BR.md).

## Origem (pivô)

A origem, ou pivô, é o ponto em volta do qual o objeto gira. A torre tem a origem na base, assim ela fica em pé no chão. O meteoro precisa da origem no centro.

## Script de otimização

O script `optimize.mjs` usa a ferramenta gltf-transform:

- Torre: sem textura, com um material cinza simples.
- Meteoro: center (põe a origem no centro), flatten, a translação embutida nos vértices, textura WebP de 1024x1024 e prune.

Resultado: torre com 0,28 MB e meteoro com 0,30 MB. Os dois saem com Y pra cima (Y-up) e com altura 1. O tamanho final na cena vem de uma constante de escala no código.

Esses modelos passaram pelo gltf-transform, não pelo exportador do Blender. A dúvida sobre a opção "+Y Up" do Blender, na nota [Cena, câmera, renderizador e o loop](../01-scene-camera-renderer-loop/notes.pt-BR.md), continua em aberto.

O arquivo do meteoro marca a extensão `EXT_texture_webp` como obrigatória. O `GLTFLoader` do three.js lê essa extensão: conferi no código-fonte do three r187, onde o `GLTFLoader.js` tem a extensão registrada.

## Respostas do roadmap

As três perguntas do tema "Carregando um modelo glb" do [ROADMAP](../../../ROADMAP.pt-BR.md), com as minhas palavras.

### O que é glTF e por que ele é o formato da web?

- glTF significa "GL Transmission Format". Serve pra transmitir 3D pela web de forma otimizada, leve e com carregamento rápido.
- Ele guarda a malha, o material, as animações e a hierarquia de peças.
- O `.glb` é a versão em arquivo único (binário).
- Virou o padrão da web porque é compacto e os navegadores e bibliotecas 3D leem bem.

### Como eu acho uma parte do modelo pelo nome?

- Pelo código, com o método `getObjectByName` do three.js. Eu passo o nome da peça e ele devolve a peça, e aí eu posso mexer só nela (ex.: abrir uma porta, puxar uma gaveta).
- Os nomes vêm do Blender. Por isso vale nomear e separar bem as peças antes de exportar. Sem nome decente não dá pra animar uma peça de cada vez.

### O que quebra quando a escala ou a origem do modelo tá errada?

- Escala errada: o modelo aparece gigante, minúsculo ou invisível, ou a câmera fica dentro dele.
- Origem errada: o modelo gira ou escala em torno do ponto errado (exemplo do lab-04: o meteoro girava pela base).
- Isso traz consequências com o `near`/`far` da câmera: o modelo pode ser cortado (não aparecer) ou ser visto de um jeito estranho.

## Explicando de dois jeitos

Daqui pra baixo cada tema tem duas versões. A "com analogia" serve pra entender e explicar pra quem está começando. A "versão técnica" serve pra explicar com o vocabulário certo.

### glTF e GLB, mais detalhes

O básico está em "O que é glTF e por que ele é o formato da web?", acima. Aqui só entra o que faltava.

- Com analogia: glTF é o "JPEG do 3D" pra web, um formato feito pra transmitir 3D de forma leve e carregar rápido. O `.glb` é como um zip que já vem com tudo dentro (malha, material, animações e hierarquia de peças).
- Versão técnica: glTF ("GL Transmission Format", Khronos) guarda geometria, materiais PBR, animações e a hierarquia de nós. O `.gltf` separa isso em arquivos (JSON, `.bin` e imagens) e o `.glb` empacota tudo num binário só.

### Carregar: load e loadAsync

Como o carregamento é assíncrono (ver "Carregamento assíncrono"), existem dois jeitos de ser avisado quando o modelo chega.

- Com analogia: carregar é como pedir uma pizza. Você faz o pedido e continua a vida, a pizza chega depois. Por isso o `load` não devolve o modelo na hora. Dá pra deixar um telefone pra ele ligar (callback) ou receber um "vale-pizza" que você troca quando chegar (Promise com `await`).
- Versão técnica:
  - O carregamento usa `fetch`, então precisa de servidor local. Não funciona abrindo o HTML direto do disco.
  - `loader.load(url, onLoad, onProgress, onError)` é o estilo callback. O `onProgress` recebe um `ProgressEvent`. O `total` pode vir 0 se o servidor não informar o tamanho, então uma barra de porcentagem às vezes não funciona (pendente de teste, ver o fim da nota).
  - `loader.loadAsync(url)` devolve uma Promise. Com `await` o código fica linear e o erro vai pra um `try/catch`.
  - Só muda o estilo de escrita. O loader e o resultado são os mesmos. Não é questão de tamanho do arquivo: callbacks aninhados ficam difíceis de ler, e `await` resolve isso. Dá pra carregar vários em sequência, ou ao mesmo tempo com `Promise.all`.

Versão callback:

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const carregador = new GLTFLoader();
carregador.load(
  './assets/torre.glb',
  (gltf) => { scene.add(gltf.scene); },          // chegou
  (progresso) => { console.log(progresso.loaded, progresso.total); },
  (erro) => { console.error(erro); }
);
```

Versão `async`/`await`:

```js
async function carregarTorre() {
  const gltf = await carregador.loadAsync('./assets/torre.glb');
  scene.add(gltf.scene);
}
```

### Vários modelos, um loading só

- Com analogia: é como um entregador que traz vários pacotes. Em vez de avisar a cada pacote, um gerente conta "chegaram 2 de 3" e avisa quando chegou tudo.
- Versão técnica: o `THREE.LoadingManager` entra no construtor do `GLTFLoader` (`new GLTFLoader(gerente)`) e conta tudo que os loaders pedem. O `onProgress(url, feitos, total)` serve pra uma barra de loading e o `onLoad` dispara quando tudo terminou.

```js
const gerente = new THREE.LoadingManager();
gerente.onProgress = (url, feitos, total) => { barra.style.width = `${(feitos / total) * 100}%`; };
gerente.onLoad = () => { /* tudo chegou: some o loading */ };
const carregador = new GLTFLoader(gerente);
```

### O padrão do lab-04: grupo primeiro, modelo depois

Esse padrão está no [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.pt-BR.md). Ele é uma alternativa às duas soluções de "Carregamento assíncrono": nem espera o carregamento pra iniciar o loop, nem checa `null` a cada quadro.

- Com analogia: é um porta-retrato. Você pendura a moldura vazia na parede primeiro e a foto entra quando chega do laboratório. Quem mexe na moldura (move, gira) não precisa saber se a foto já chegou. No lab-04 o grupo é a moldura, o modelo é a foto e o loop só mexe na moldura.
- Versão técnica:
  - O grupo (`THREE.Group`) é criado e adicionado à cena de forma síncrona. O loop transforma o grupo desde o primeiro quadro (posição, rotação). Quando o `loadAsync` resolve, o `gltf.scene` entra como filho do grupo e herda as transformações dele.
  - Vantagens: o loop não precisa checar `null`, a página não espera o download e os filhos do grupo (como a `PointLight` do meteoro, ver [Efeitos do lab-04](../06-efeitos-lab-04/notes.pt-BR.md)) já funcionam antes do modelo aparecer.
  - Alternativa: esperar tudo carregar antes de iniciar o loop. É mais simples, mas o usuário vê a tela vazia enquanto espera e precisa de um loading.
  - Custo: o modelo "aparece de repente" quando chega. Num site de cliente vale ter loading ou fade-in pra isso não parecer defeito.

```js
export const torre = new THREE.Group();            // já existe na cena
export async function carregarTorre() {
  const gltf = await carregador.loadAsync('./assets/torre-otimizada.glb');
  torre.add(gltf.scene);                           // entra quando chegar
}
```

### O que vem dentro do resultado

- Com analogia: o resultado é uma caixa de peças. A peça principal (`gltf.scene`) vem junto com as animações e câmeras que vieram do Blender, se existirem.
- Versão técnica:
  - `gltf.scene`: o `THREE.Group` principal, o que se usa quase sempre.
  - `gltf.scenes`: todas as cenas do arquivo.
  - `gltf.animations`: lista de `AnimationClip`, que tocam com um `AnimationMixer`.
  - `gltf.cameras`: câmeras do arquivo.
  - `gltf.asset`: metadados.

### Mexer nas peças: getObjectByName e traverse

O `getObjectByName` já aparece em "Como eu acho uma parte do modelo pelo nome?". Aqui entra o `traverse` e as duas versões.

- Com analogia: `getObjectByName` é chamar uma peça pelo nome numa gaveta etiquetada ("porta_esquerda"). Os nomes vêm do Blender, por isso vale nomear bem as peças antes de exportar. `traverse` é passar a mão em todas as gavetas, uma por uma, inclusive as de dentro das gavetas.
- Versão técnica:
  - `getObjectByName(nome)` devolve o primeiro objeto da hierarquia com aquele nome. Permite animar só uma peça.
  - `traverse(callback)` visita o objeto e todos os descendentes de forma recursiva (filhos, netos, bisnetos). Dentro dele, `peca.isMesh` filtra o que é malha (geometria + material), deixando de fora grupos, luzes e câmeras. Uso típico: ligar `castShadow` e `receiveShadow` em todas as malhas do modelo.

```js
const porta = gltf.scene.getObjectByName('porta_esquerda');
porta.rotation.y = Math.PI / 2;

gltf.scene.traverse((peca) => {
  if (peca.isMesh) {
    peca.castShadow = true;
    peca.receiveShadow = true;
  }
});
```

### Escala e origem erradas, em outras palavras

As consequências já estão em "O que quebra quando a escala ou a origem do modelo tá errada?" e o pipeline em "Script de otimização". Aqui ficam as duas versões.

- Com analogia: escala errada é encomendar uma mesa e receber uma de casa de boneca (ou um prédio). Origem errada é girar uma porta pelo meio em vez de pelas dobradiças.
- Versão técnica:
  - Escala errada: se o modelo ficar fora da faixa entre `near` e `far` da câmera, ele é cortado.
  - Origem (pivô) errada: o objeto gira e escala em torno do ponto errado. Conserta no Blender ou normalizando o modelo no pipeline.
  - No pipeline do lab-04, o `optimize.mjs` (gltf-transform) deixa os dois modelos com altura 1, e o tamanho final vem de uma constante de escala no código.

### Outros formatos e compressão

- `.gltf` (arquivos separados) usa o mesmo loader. `.fbx` e `.obj` têm loaders próprios, mas o padrão da web é glTF.
- O `DRACOLoader` e o `MeshoptDecoder` (ligados ao `GLTFLoader` com `setDRACOLoader` e `setMeshoptDecoder`) comprimem a geometria. O `KTX2Loader` serve pra texturas comprimidas.

## Pra conferir depois

- A versão do three.js usada no lab-03b (não atualizar no lab-04).
- Detalhes de configuração do `DRACOLoader`, `MeshoptDecoder` e `KTX2Loader` (caminho do decodificador, etc.): conferir na documentação do three.js antes de usar ou ensinar.
- Se o progresso do `load` realmente informa `total` 0 em servidores sem `Content-Length`. O comportamento está descrito, mas não foi testado.

Lab relacionado: [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.pt-BR.md)
