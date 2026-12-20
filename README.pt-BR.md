# 3D Web Study

[English](README.md)

Eu quero fazer sites com 3D e animação de scroll e vender pra negócios locais. Eu uso IA pra escrever a maior parte do código, e não pretendo escrever todo o Three.js e o GSAP na mão. Mas quero entender o suficiente pra ler o que ela gera, revisar, arrumar quando quebrar e saber por que uma cena fica boa ou pesada. Eu já sei usar o Blender, então modelo as peças eu mesmo e uso bibliotecas grátis e ferramentas de IA pra ir mais rápido.

Então tô estudando Three.js, animação de scroll com GSAP, Blender pra web e performance, do básico pra cima, focando no que eu preciso pra isso.

Esse repositório é onde eu guardo as minhas anotações desse estudo.

## Como tá organizado

As anotações ficam em `notes/`, separadas por área: `threejs`, `gsap`, `blender`, `performance` e `real-places`. Cada sessão de estudo tem sua própria pasta numerada dentro da área, na ordem em que eu estudei. Uma sessão pode cobrir vários temas, e a anotação separa eles com títulos. Toda pasta tem a mesma anotação em dois idiomas: `.en.md` pra inglês e `.pt-BR.md` pra português. As pastas vazias com `.gitkeep` só guardam o nome do próximo tema.

A pasta `examples/` é pras coisas que eu construo enquanto estudo. Cada projeto tem que terminar publicado e funcionando.

A pasta `assets/` só guarda os modelos `.glb` finais e otimizados que os exemplos usam. Arquivos do Blender, texturas pesadas e escaneamentos ficam fora do Git, e o [assets/README.pt-BR.md](assets/README.pt-BR.md) explica onde eles ficam.

Os temas que eu ainda quero estudar tão no [ROADMAP.pt-BR.md](ROADMAP.pt-BR.md), em listas por área e nível.

## Projetos

| Projeto | Status |
|---|---|
| [Bolinha quicando com scroll](examples/bouncing-ball/README.pt-BR.md) | planejado |
| [Site de marcenaria com scroll](examples/woodshop-scroll/README.pt-BR.md) | planejado |

## Labs

- [lab-01](./lab-01): cubo girando com cena, câmera, renderizador e loop de renderização.
- [lab-02](./lab-02): esfera quicando com luz, material e sombra.
- [lab-03](./lab-03): esfera controlada pelo scroll com GSAP e ScrollTrigger.
- [lab-03b-modular](./lab-03b-modular): o lab-03 dividido em módulos.
- [lab-04-meteoro-torre](./lab-04-meteoro-torre): meteoro caindo atrás de uma torre com rastro de partículas, e um impacto que deixa o céu vermelho.

## Anotações

### Three.js

| # | Tema | English | Português |
|---|---|---|---|
| 01 | Cena, câmera, renderizador e o loop de renderização | [English](notes/threejs/01-scene-camera-renderer-loop/notes.en.md) | [Português](notes/threejs/01-scene-camera-renderer-loop/notes.pt-BR.md) |
| 02 | Setup: npm, importmap e módulos | [English](notes/threejs/02-setup-npm-modulos/notes.en.md) | [Português](notes/threejs/02-setup-npm-modulos/notes.pt-BR.md) |
| 03 | Luz, material e sombra | [English](notes/threejs/03-luz-material-sombra/notes.en.md) | [Português](notes/threejs/03-luz-material-sombra/notes.pt-BR.md) |
| 04 | Arquitetura modular | [English](notes/threejs/04-arquitetura-modular/notes.en.md) | [Português](notes/threejs/04-arquitetura-modular/notes.pt-BR.md) |
| 05 | Carregar, usar e otimizar modelos .glb | [English](notes/threejs/05-carregar-glb/notes.en.md) | [Português](notes/threejs/05-carregar-glb/notes.pt-BR.md) |
| 06 | Efeitos do lab-04: brilho, rastro e impacto | [English](notes/threejs/06-efeitos-lab-04/notes.en.md) | [Português](notes/threejs/06-efeitos-lab-04/notes.pt-BR.md) |

### GSAP e scroll

| # | Tema | English | Português |
|---|---|---|---|
| 01 | GSAP e ScrollTrigger: tween, timeline, scrub e pin | [English](notes/gsap/01-scrolltrigger-scrub-pin/notes.en.md) | [Português](notes/gsap/01-scrolltrigger-scrub-pin/notes.pt-BR.md) |

### Blender pra web

| # | Tema | English | Português |
|---|---|---|---|

### Performance

| # | Tema | English | Português |
|---|---|---|---|

### Lugares reais

| # | Tema | English | Português |
|---|---|---|---|

## Como eu estudo

Eu assisto ou leio alguma coisa sobre o tema, escrevo as anotações com as minhas palavras e depois reviso pra corrigir o que entendi errado. Quando dá, eu ligo o tema com um projeto que eu tô fazendo, tipo o [site de marcenaria com scroll](examples/woodshop-scroll/README.pt-BR.md).

## Referências

- [Discover three.js](https://discoverthreejs.com), série de tutoriais grátis
- [Manual do three.js](https://threejs.org/manual/)
- [GSAP Learning Center](https://gsap.com/community/learning)
- [Poly Haven](https://polyhaven.com), modelos, texturas e HDRIs grátis em CC0
- [Kenney](https://kenney.nl) e [Quaternius](https://quaternius.com), modelos low poly grátis em CC0
