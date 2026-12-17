# Efeitos do lab-04: brilho, rastro e impacto

[English](notes.en.md)

Data: 2026-12-17. Os efeitos do [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.pt-BR.md): um meteoro cai em direção a uma torre conforme o scroll. Como os modelos foram carregados e otimizados está em [Carregar e otimizar modelos .glb](../05-carregar-glb/notes.pt-BR.md).

## Fases do lab

1. Cena, meteoro e luz.
2. Rastro.
3. Impacto.

Teclas de teste: R reinicia e I dispara o impacto.

## Brilho feito em código

O meteoro não tem textura de cor, então o brilho vem do código:

- Uma cor emissiva laranja no material (emissiva é a cor que o material mostra mesmo sem luz batendo nele).
- Uma `PointLight` laranja filha do meteoro, sem sombra. Por ser filha, ela anda junto com ele (a hierarquia pai e filho está na nota [Cena, câmera, renderizador e o loop](../01-scene-camera-renderer-loop/notes.pt-BR.md)).

A torre escura contra essa luz vira uma silhueta.

A luz do meteoro não tem sombra, o que segue a regra de no máximo uma luz com sombra da nota [Luz, material e sombra](../03-luz-material-sombra/notes.pt-BR.md).

## Rastro

O rastro usa `THREE.Points` com mistura aditiva (additive blending). As partículas vêm de um pool: um número fixo de partículas que são reaproveitadas, pra não criar e destruir objetos a cada quadro.

## Caminho por scroll, impacto por tempo

- O caminho do meteoro depende do scroll: a posição é uma função do `progress`.
- O impacto depende do tempo: usa o delta time em segundos (explicado na nota [Cena, câmera, renderizador e o loop](../01-scene-camera-renderer-loop/notes.pt-BR.md)). Ele é disparado uma vez, quando o `progress` cruza o ponto final.

### Flag de disparo

Uma flag é uma variável de sim ou não. Sem ela, o impacto reiniciaria a cada quadro enquanto o `progress` estivesse parado no fim. A flag marca que o impacto já foi disparado, e volta ao estado inicial quando o `progress` cai abaixo do limiar.

## Impacto

- Um anel de onda de choque.
- Faíscas com gravidade, também vindas de um pool.
- Um flash na luz.
- Um tremor de câmera curto, que vai diminuindo.

A torre não é destruída neste lab.

## Pixel ratio

O pixel ratio está limitado em 2. Esse valor ainda está pra conferir (veja o final e a nota [Cena, câmera, renderizador e o loop](../01-scene-camera-renderer-loop/notes.pt-BR.md)).

## Ideias pra depois

- Destruição da torre: um truque barato, uma animação assada no Blender, ou física em tempo real (esta última não é recomendada).
- Rachaduras laranja no meteoro: textura do Meshy, pintura no Blender, ou emissivo, luz e partículas em código.
- Reflexo do sol (sun glint) e lens flare: deixar pro final.

## Dificuldades do Claude e do Claude Code com three.js e GSAP

O que costuma dar problema:

- Ele não tem retorno visual, não vê a tela.
- As versões das bibliotecas mudam.
- Números espaciais (posições, distâncias).
- Eixo, escala e pivô dos modelos.
- Performance no celular.
- Shaders.
- Tela preta sem nenhum erro.

Como diminuir isso: passar as versões, a estrutura e os limites, mandar prints e a saída do console, e pedir passos pequenos.

## Pra conferir depois

- O valor 2 pro limite do pixel ratio.
- O sinal e a faixa do bias da sombra, e as intensidades de luz na versão nova do three.js. Esses já estão pendentes na nota [Luz, material e sombra](../03-luz-material-sombra/notes.pt-BR.md) e no [ROADMAP](../../../ROADMAP.pt-BR.md).

Lab relacionado: [lab-04-meteoro-torre](../../../lab-04-meteoro-torre/README.pt-BR.md)
