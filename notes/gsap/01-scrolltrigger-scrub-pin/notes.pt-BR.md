# GSAP e ScrollTrigger: tween, timeline, scrub e pin

[English](notes.en.md)

Data: 2026-12-17. Roadmap: GSAP e scroll, nível 1, "Progresso do scroll e ScrollTrigger". O que está aqui eu vi no [lab-03](../../../lab-03/README.md) e no [lab-03b-modular](../../../lab-03b-modular/README.md).

## Tween e timeline

Um tween é uma animação de um ponto A até um ponto B (por exemplo, um número indo de 0 a 1). Uma timeline é uma sequência de tweens, um depois do outro.

## ScrollTrigger

O ScrollTrigger é o plugin do GSAP que liga uma animação ao scroll da página. Em vez de a animação rodar sozinha no tempo, quem manda nela é a posição do scroll.

### scrub

- `scrub: true`: a animação acompanha o scroll direto, sem atraso.
- `scrub: número`: o número é o tempo, em segundos, que a animação leva pra alcançar o scroll. Isso suaviza o movimento.

No lab-03 eu testei `scrub` 23 e ficou lento demais: a animação demorava muito pra alcançar o scroll.

### pin

O `pin` segura um elemento na tela enquanto o scroll continua. No lab-03, sem o pin, a cena inteira rolava embora junto com a página.

As duas opções (`scrub` com `true` ou número, e `pin`) eu conferi na documentação oficial.

Exemplo do `scroll.js` do lab-03b:

```js
gsap.to(estado, {
  progresso: 1,
  ease: 'none',
  scrollTrigger: {
    trigger: '#pagina',
    pin: '#cena',
    scrub: SUAVIZACAO_SCRUB, // 0.5 segundo
  },
});
```

## O GSAP não desenha nada

O GSAP não renderiza nada. Ele anima um objeto simples, que é o estado (no exemplo acima, `estado.progresso`). O loop do three.js lê esse número a cada quadro e usa ele pra mexer na cena. Como isso fica dividido em arquivos está em [Arquitetura modular](../../threejs/04-arquitetura-modular/notes.pt-BR.md), e o caminho do scroll até a cena está em [Cena, câmera, renderizador e o loop](../../threejs/01-scene-camera-renderer-loop/notes.pt-BR.md).

## Pra conferir depois

- A licença do GSAP num site de cliente.

Labs relacionados: [lab-03](../../../lab-03/README.pt-BR.md), [lab-03b-modular](../../../lab-03b-modular/README.pt-BR.md)
