# Luz, material e sombra

[English](notes.en.md)

Data: 2026-12-16. Roadmap: Three.js, nível 1, "Malhas, materiais e luzes" e a parte de sombras de "Sombras e iluminação de ambiente".

## Luz

O material Standard calcula a cor a partir da luz que bate na superfície. Sem luz não tem conta pra fazer, então fica preto.

Tipos de luz, comparando com o Blender:

- Ambient: ilumina tudo igual, sem direção e sem sombra. É o preenchimento, pro lado escuro não ficar preto total.
- Directional: é o Sun do Blender. Raios paralelos que vêm de uma direção. É a mais barata e boa pra sombra.
- Point: uma lâmpada, ilumina pra todos os lados e enfraquece com a distância.
- Spot: um cone de luz, como uma lanterna.

Pra bolinha uso uma Ambient fraca mais uma Directional.

No vocabulário de audiovisual, a direcional é a luz principal (key light) e a ambiente é o preenchimento (fill light). Com pouca ambiente a cena fica dramática e escura. Com muita ambiente ela perde a sombra e o drama e fica "infantilizada".

A luz direcional usa só a direção, não a distância, como o sol. Por isso a posição (1, 0, 0) e a posição (3, 0, 0) dão o mesmo resultado: é a mesma direção. Uma luz Point mudaria, porque enfraquece com a distância. Uma ressalva: se a luz direcional ficar muito longe, a sombra pode ser cortada, porque a "foto" de sombra dela tem tamanho limitado. A posição (0, 1, 0) ilumina totalmente de cima. A posição (3, 5, 2) é uma diagonal de três quartos, que fica mais bonita e é o ângulo clássico do cinema.

O material Standard tem roughness (rugosidade) e metalness (metal), parecidos com o Principled do Blender. Tutoriais antigos usam valores de intensidade de luz que, na versão nova, dão resultados diferentes. Então ajusto a intensidade no olho. Não tenho certeza de todos os detalhes dessa mudança.

## Sombra

A sombra não é desenhada pelo código. O renderizador calcula ela sozinho a partir da luz. As chaves do código são só permissões, e ficam desligadas por padrão porque sombra é cara. Pra existir sombra projetada, precisa de quatro chaves:

1. No renderizador: ligar o mapa de sombra (`shadowMap.enabled`).
2. Na luz: `light.castShadow`, que diz "essa luz pode gerar sombra".
3. No objeto que bloqueia a luz (a bolinha): `ball.castShadow`, que diz "esse objeto projeta sombra".
4. No objeto onde a sombra cai (o chão): `floor.receiveShadow`.

O `castShadow` aparece em dois lugares com sentidos diferentes, na luz e no objeto.

Existem dois tipos de sombra. A sombra própria é o lado escuro do próprio objeto, onde a luz não bate, e não depende de nenhuma chave de sombra. A sombra projetada é a que cai em outra superfície, e precisa das quatro chaves e de uma superfície pra receber. Sem chão, a bolinha continua com o lado escuro, mas não tem sombra projetada.

Como ela nasce: a luz "tira uma foto" da cena do ponto de vista dela, só de profundidade, e usa isso pra saber o que está na sombra. Por isso sombra custa caro, principalmente no celular: cada luz com sombra obriga a cena a ser desenhada mais uma vez por quadro. Regra: no máximo uma luz com sombra.

Com a luz na diagonal, a sombra se afasta da bolinha quando ela sobe e se junta quando ela bate no chão. Isso é normal, não é bug. Quando a borda da sombra aparece em "escadinha", é a resolução do mapa de sombra. Aumentar o tamanho do mapa suaviza, mas custa mais.

## Bias

O bias resolve um bug visual chamado shadow acne, que são listras ou ruído em superfícies que deviam estar iluminadas. Acontece porque a superfície compara a própria profundidade com a "foto" da luz e, por falta de precisão, às vezes acha que está na sombra de si mesma. O bias é um pequeno empurrão nessa comparação. O acne não é erro do meu código, é uma limitação da técnica.

Com bias demais a sombra se descola do objeto (peter-panning). O sinal importa. No meu teste, com bias +0.05 a sombra da bolinha sumiu (hipótese: o chão inteiro ficou em sombra, mas não confirmei olhando o chão), e com -0.05 não vi diferença. Valores típicos que eu conheço são negativos e minúsculos, na casa de -0.0001 a -0.001, mas não tenho certeza.

Com bias 0 não vi acne nenhum na minha cena. Regra prática: só mexo no bias quando aparece acne. Se aparecem listras, tento um valor pequeno e negativo. Se a sombra se descola ou some, o valor está grande demais. Se nada disso acontece, deixo em paz.

Lab relacionado: [lab-02](../../../lab-02/README.pt-BR.md)
