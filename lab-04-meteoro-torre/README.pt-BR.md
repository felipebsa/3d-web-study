# lab-04-meteoro-torre

[English](README.md)

Um meteoro cai à noite atrás de uma torre conforme você rola a página, e explode quando o scroll chega ao fim. O código parte do [lab-03b-modular](../lab-03b-modular/README.pt-BR.md) e mantém as regras dele: só o `scroll.js` conhece o GSAP, e o progresso segue um caminho só.

O meteoro brilha em laranja, deixa um rastro de faíscas e cai no chão atrás da torre, um pouco à esquerda. No impacto, um clarão ilumina a cena, uma onda de choque e uma bola de fogo se espalham, faíscas voam e quicam, e a câmera treme. Depois um vermelho escarlate sobe da borda de baixo da tela e toma o céu. A torre continua de pé na frente, como silhueta escura, com um contorno dourado nas bordas viradas para o impacto, como se um sol tivesse nascido atrás dela. A torre não é destruída.

## Como rodar

1. Dentro de `lab-04-meteoro-torre/`, rode `npm install`.
2. No VS Code com a extensão Live Server, clique com o botão direito no `index.html` e escolha "Open with Live Server". Os modelos são carregados com `fetch`, então abrir o arquivo direto do disco não funciona.

Role a página para o meteoro descer. I dispara o impacto na mão, R volta ao topo, A liga e desliga a luz ambiente e D liga e desliga a lua.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `index.html` | página e importmap (`three/addons/` aponta para `examples/jsm/`) |
| `main.js` | liga os módulos e começa a carregar os modelos |
| `cena.js` | cena, névoa, câmera fixa e o tremor dela, renderizador (pixel ratio limitado a 2) e resize |
| `luzes.js` | luz ambiente, a lua (a única luz que projeta sombra) e as teclas A e D |
| `ceu.js` | cúpula do céu onde o vermelho escarlate sobe depois do impacto; também avermelha a névoa |
| `chao.js` | o chão |
| `carregador.js` | o GLTFLoader único que os modelos compartilham |
| `torre.js` | grupo da torre; carrega `torre-otimizada.glb`, a pinta como silhueta escura e acende o contorno dela no impacto |
| `meteoro.js` | grupo do meteoro com a PointLight laranja; carrega `meteoro-otimizado.glb`, aplica o emissivo, posiciona pelo progresso, gira pelo tempo, aplica o flash do impacto e esconde a pedra |
| `particulas.js` | o sprite redondo que o rastro e as faíscas compartilham |
| `rastro.js` | o rastro do meteoro: um pool fixo de partículas (`THREE.Points`, mistura aditiva) |
| `faiscas.js` | faíscas do impacto: outro pool fixo, com gravidade e quique |
| `impacto.js` | anel da onda de choque, bola de fogo e as curvas no tempo de flash, tremor e céu vermelho |
| `scroll.js` | GSAP e ScrollTrigger (pin, scrub, markers); escreve o progresso e a flag do impacto; teclas R e I |
| `estado.js` | progresso, flag do impacto e contador de impactos |
| `loop.js` | lê o estado, usa `THREE.Timer` para o delta time, roda rastro e impacto, aplica os efeitos e desenha cada quadro |
| `assets/` | os dois modelos `.glb` otimizados |

O estado segue um caminho só: `scroll.js` → `estado.js` → `loop.js` → cena. Só o `scroll.js` escreve nele, e por isso a tecla I também mora lá.

Os grupos da torre e do meteoro existem antes de os modelos chegarem. O loop move os grupos desde o primeiro quadro, e cada modelo aparece dentro do seu grupo quando termina de carregar, então nada espera o download. A luz do meteoro é filha do grupo dele, por isso anda e ilumina a cena mesmo antes de o modelo aparecer.

A posição do meteoro depende só do progresso do scroll: rolar para cima o devolve ao mesmo lugar. O giro depende do tempo e continua com a página parada.

## O rastro

O `rastro.js` aloca todas as partículas uma vez só, num pool de `TAMANHO_POOL` posições, e não cria nenhum objeto durante a animação. A cada quadro ele reescreve números nos mesmos arrays. Uma partícula nova ocupa o lugar da mais velha, dando a volta no pool em círculo.

Quantas partículas nascem depende do tempo, então o rastro fica igual a 60 ou a 144 Hz. Cada uma vive `VIDA_PARTICULA` segundos, contados com o delta time, e esfria de amarelo para vermelho escuro até ficar preta. A mistura é aditiva: uma partícula preta não soma luz e some sem precisar ser removida. Quando um scroll rápido leva o meteoro vários metros num quadro, as partículas novas se espalham no caminho entre a posição antiga e a nova, e o rastro não sai em bolos.

O rastro é minimalista de propósito: poucas partículas, pequenas e de vida curta, para parecer uma linha fina de brasas e não uma labareda.

## O impacto

O disparo depende do scroll; tudo depois dele depende do tempo. O `scroll.js` confere o progresso a cada vez que o GSAP o atualiza. Quando o progresso cruza o `LIMIAR_IMPACTO` subindo, ele liga `impactoDisparado` e soma 1 em `contadorImpactos`. Quando o progresso volta abaixo do limiar, ele desliga a flag, e o impacto dispara de novo na próxima descida. A tecla I só soma no contador.

O loop não escreve no estado, então não pode apagar um pedido de "dispare agora". Ele guarda o último valor do contador que atendeu e dispara o impacto quando o número muda. A partir daí o `impacto.js` conta os segundos com o delta time e calcula cada efeito: o anel cresce e some em cerca de 1 s, a bola de fogo incha, o flash chega ao pico quase na hora e decai, e o tremor morre de forma quadrática. O `meteoro.js` aplica o flash na luz do meteoro, multiplicando intensidade e alcance para o clarão chegar à cena inteira.

O céu vermelho fica no `ceu.js`, numa esfera em volta da cena com um shader pequeno. A altura de cada pixel na tela decide se ele já ficou vermelho, então o vermelho sobe da borda de baixo da imagem, para onde quer que a câmera aponte. A torre fica na frente da esfera e continua silhueta. O vermelho fica enquanto o scroll estiver no fim e desce quando você rola para cima. Disparado com I fora do fim, ele segura `SEGURAR_VERMELHO_TESTE` segundos e desce.

O contorno da torre é uma luz de borda (rim light) encaixada no material padrão dela com `onBeforeCompile`. Um termo fresnel acende as bordas que ficam de lado para a câmera, e um segundo termo deixa só as bordas viradas para `DIRECAO_SOL`, a direção do impacto. Sem esse segundo termo, quase toda superfície das vigas finas contava como borda, e a torre inteira acendia. O contorno chega ao pico com o flash e depois acompanha o céu vermelho, subindo e descendo junto com ele.

Com o scroll no fim, a pedra fica escondida e o rastro para de soltar partículas. A luz do meteoro continua acesa, como brasa no chão. As partículas estão sem névoa: a névoa pinta até partícula preta (morta) com a cor dela, e quando ela ficou vermelha as mortas apareciam como uma mancha no céu.

## As tangentes do meteoro

A primeira versão do `meteoro-otimizado.glb` tinha o atributo `TANGENT` quebrado: 3 componentes em vez dos 4 que o glTF exige, e cerca de metade deles vetores zero. Com isso o normal map deixava a pedra escura. O arquivo atual vem sem `TANGENT`, e o three.js calcula as tangentes no shader. O `meteoro.js` continua avisando no console se voltar um arquivo com esse problema.

## Relacionados

- [lab-03](../lab-03/README.pt-BR.md) e [lab-03b-modular](../lab-03b-modular/README.pt-BR.md): a mesma estrutura guiada pelo scroll, com uma esfera
- [Efeitos do lab-04: brilho, rastro e impacto](../notes/threejs/06-efeitos-lab-04/notes.pt-BR.md)
- [Carregar e otimizar modelos .glb](../notes/threejs/05-carregar-glb/notes.pt-BR.md)
- [Arquitetura modular](../notes/threejs/04-arquitetura-modular/notes.pt-BR.md)
- [GSAP e ScrollTrigger: tween, timeline, scrub e pin](../notes/gsap/01-scrolltrigger-scrub-pin/notes.pt-BR.md)
- [Cena, câmera, renderizador e o loop de renderização](../notes/threejs/01-scene-camera-renderer-loop/notes.pt-BR.md)
- [Setup: npm, importmap e módulos](../notes/threejs/02-setup-npm-modulos/notes.pt-BR.md)
- [Luz, material e sombra](../notes/threejs/03-luz-material-sombra/notes.pt-BR.md)
