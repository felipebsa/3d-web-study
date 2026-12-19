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

## Pra conferir depois

- A versão do three.js usada no lab-03b (não atualizar no lab-04).

Lab relacionado: [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.pt-BR.md)
