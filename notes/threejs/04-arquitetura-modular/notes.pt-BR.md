# Arquitetura modular

[English](notes.en.md)

Data: 2026-12-17. Como o [lab-03b-modular](../../../lab-03b-modular/README.pt-BR.md) divide o código do lab-03 em arquivos, e por quê.

## Os arquivos

Cada arquivo cuida de uma coisa:

- `estado.js`: o estado compartilhado (no lab-03b, só o `progresso`, de 0 a 1).
- `scroll.js`: o único arquivo que conhece o GSAP.
- `loop.js`: lê o estado, atualiza a cena e renderiza.
- `cena.js`, `luzes.js`, `objetos.js`: montam a cena, as luzes e os objetos.
- `main.js`: liga tudo.

A tabela completa está no [README do lab-03b](../../../lab-03b-modular/README.pt-BR.md).

## Fluxo de uma direção só

O dado anda num sentido só:

```
scroll -> estado -> loop -> cena
```

O scroll nunca mexe na cena direto, e a cena nunca escreve no estado. Esse é o mesmo caminho descrito em "Fluxo do scroll" na nota [Cena, câmera, renderizador e o loop](../01-scene-camera-renderer-loop/notes.pt-BR.md), agora com cada passo num arquivo.

## Single writer

Single writer quer dizer "um escritor só": cada parte do estado tem só um arquivo que escreve nela. Os outros só leem. No lab-03b, quem escreve o `progresso` é o `scroll.js`, e o `loop.js` só lê.

## Separação de responsabilidades, não SOLID

O nome disso é separação de responsabilidades em módulos. SOLID é um conjunto de princípios de orientação a objetos, não o nome dessa arquitetura.

## Fábricas ou classes

Uma fábrica é uma função que cria e devolve um objeto. Uma classe faz o mesmo papel com `class` e `new`. As duas servem. Nos labs eu uso fábricas porque são mais simples.

## Ordem dentro do loop

Primeiro atualiza o estado e a cena, depois renderiza. O motivo está na nota [Cena, câmera, renderizador e o loop](../01-scene-camera-renderer-loop/notes.pt-BR.md).

Lab relacionado: [lab-03b-modular](../../../lab-03b-modular/README.pt-BR.md)
