# Cena, câmera, renderizador e o loop de renderização

[English](notes.en.md)

Data: 2026-12-15. Roadmap: Three.js, nível 1, "Cena, câmera, renderizador e o loop de renderização". No caminho eu também passei por malhas, coordenadas, hierarquia e delta time, que têm seções próprias abaixo.

## Visão geral

Pensa num set de filmagem. A cena é o cenário, a câmera é de onde eu filmo, o renderizador revela a imagem na tela, e o loop repete isso várias vezes por segundo pra virar animação. Sem o loop, o renderizador tira só uma foto.

## Cena

A cena é o mundo, um container. Tudo que eu quero ver (objetos, luzes) precisa ser adicionado nela. Se eu crio um objeto e esqueço de adicionar, ele existe na memória mas nunca aparece. Quem guarda os objetos é a cena, não o renderizador.

Criar a geometria, o material e a malha (mesh) não coloca nada na cena. Quem liga o objeto à cena é uma linha separada, o `scene.add`.

## Câmera

A câmera é o ponto de vista: de onde eu olho pra cena e pra onde. Eu uso a `PerspectiveCamera` porque ela imita o olho. O que está longe fica menor, e isso dá a sensação de profundidade.

Ela tem quatro números:

- `fov`: campo de visão, o quanto a câmera abre.
- `aspect`: proporção, largura dividida pela altura. Se estiver errado, a imagem fica esticada ou fina demais.
- `near`: a distância mínima que ela enxerga.
- `far`: a distância máxima que ela enxerga. O que está fora desse intervalo some.

Se a câmera e o objeto começam os dois em 0, 0, 0, a câmera fica dentro do objeto e eu não vejo nada. Preciso afastar a câmera.

## Renderizador e canvas

O renderizador (`WebGLRenderer`) recebe a cena e a câmera e entrega uma imagem. A imagem aparece num canvas. As contas pesadas rodam na placa de vídeo (GPU), via WebGL.

O canvas é um elemento HTML, a tag `<canvas>`: um retângulo em branco dentro da página onde o código consegue desenhar pixel por pixel. Não tem relação com o canvas de apps de slide. O renderizador cria ele, mas eu preciso colocar dentro da página, senão não aparece.

Eu configuro duas coisas no renderizador: o tamanho do canvas e o pixel ratio. No celular, tela de alta densidade deixa a imagem mais nítida mas mais pesada, então normalmente se limita o ratio em 2 (conferir, veja o final).

## Loop de renderização

O renderizador tira uma foto por chamada. Pra ter animação, eu chamo de novo a cada quadro, umas 60 vezes por segundo. O navegador tem o `requestAnimationFrame` pra isso, e o three.js tem o `setAnimationLoop` como atalho.

Cada volta do loop segue esta ordem: primeiro atualiza o estado (mexe a bolinha, lê o scroll), depois renderiza. Se fosse ao contrário, a foto sairia com o estado do quadro anterior, e a imagem ficaria sempre um quadro atrasada.

Atualizar sem renderizar: a mudança acontece mas eu não vejo. Renderizar sem atualizar: eu vejo a mesma foto pra sempre.

## Resize

Quando a janela muda de tamanho, ou o celular gira, o ajuste não acontece dentro do loop. Acontece quando a janela avisa o novo tamanho. O listener faz três coisas: atualiza o `aspect` da câmera (largura dividida por altura), atualiza o tamanho do renderizador, e manda a câmera recalcular a projeção (`updateProjectionMatrix`). Se eu esquecer, a imagem fica esticada ou borrada.

A `projectionMatrix` é uma tabela de contas que a câmera usa pra transformar um ponto 3D do mundo em um ponto 2D na tela, usando `fov`, `aspect`, `near` e `far`. Mudou o `aspect`, a tabela fica velha e precisa ser recalculada.

## Malha: geometria e material

Um objeto visível (malha, ou mesh) tem duas partes. A geometria é a forma física, como a malha do Blender. O material é a aparência: cor, brilho, e existem tipos prontos (um básico, um metálico, e assim por diante). Alguns materiais dependem de luz e ficam pretos sem ela. 

O cubo do primeiro lab, com o material Standard e sem nenhuma luz, ficou preto, como esperado. O material Basic ignora luz, então aparece com a cor chapada, sem sombreado. Os dois aceitam cor (usei hexadecimal com a minha paleta: creme no fundo e verde oliva no objeto). O Standard é o que depende de luz e é o que vamos usar no resto do projeto. Mais em [Luz, material e sombra](../03-luz-material-sombra/notes.pt-BR.md).

## Coordenadas e Blender

No three.js, x é horizontal, y é vertical (pra cima) e z é a profundidade. No Blender, o eixo pra cima é o z, então um modelo importado pode aparecer deitado ou de costas.

Minha solução é exportar do Blender em `.glb` em vez de `.obj`, porque o `.glb` já converte pro eixo certo. Na hora de exportar, preciso ver se a opção "+Y Up" está ligada. Acho que vem ligada por padrão, mas ainda não confirmei.

## Hierarquia (pai e filho)

Funciona como o parent do Blender (Ctrl+P). No three.js eu agrupo objetos: quando mexo no pai, os filhos vão junto. A posição do filho é contada a partir do pai, não do mundo. Eu ainda crio cada peça, mas agrupo elas sob um pai e mexo só nele. Vai servir pro gabinete da marcenaria, que tem várias placas se movendo como uma peça só.

## Delta time

Se eu mover a bolinha "um passo por quadro", numa tela de 120 Hz ela anda o dobro da velocidade de uma de 60 Hz. É um bug sutil. A solução é mover por tempo: medir quanto tempo passou desde o quadro anterior (delta time) e multiplicar a velocidade por isso. O three.js tem o `Timer` pra medir isso. Ele tem um método `update`, que precisa ser chamado a cada quadro, e o `getDelta` devolve o tempo em segundos. Os milissegundos são só o horário que entra no `update`. A velocidade do movimento depende desse delta e não do fps.

O `Clock` está marcado como obsoleto desde a versão r183, com aviso pra usar o `Timer` (conferi no código da versão 0.187.0).

Quando a animação roda mais rápida num aparelho que em outro, a primeira suspeita é a falta de delta time.

## Fluxo do scroll

O scroll não mexe na bolinha direto. O caminho é:

1. O usuário rola a página.
2. A página atualiza uma variável.
3. O loop lê essa variável a cada quadro.
4. O loop muda a posição da bolinha.
5. O renderizador renderiza.

Quem guarda o valor e quem usa o valor são papéis separados. O renderizador não guarda nada disso, ele só desenha. Mais pra frente o GSAP vai cuidar do passo de atualizar a variável de forma suave.

## Checklist de tela preta

Quando a tela está preta, conferir nesta ordem:

1. O objeto foi adicionado na cena?
2. Algo está chamando o render a cada quadro?
3. A câmera está afastada do objeto, e não em 0, 0, 0 junto com ele?

Depois disso, se o objeto aparece mas fica preto, falta luz pro material. Se a imagem está esticada, conferir o `aspect` e o resize.

## O que vem depois

Ordem sugerida:

1. Luz, material e sombra. As luzes são parecidas com as do Blender (o Sun vira luz direcional). A sombra no three.js precisa ser ligada de propósito e pesa no celular.
2. Importar meu próprio modelo `.glb`. Feito no lab-04, está em [Carregar e otimizar modelos .glb](../05-carregar-glb/notes.pt-BR.md).
3. Performance e otimização.

O objetivo não é decorar esse fluxo. É entender o suficiente pra revisar, testar e consertar código gerado por IA.

## Pra conferir depois

- A opção "+Y Up" do exportador do Blender.
- O limite de 2 no pixel ratio.
- Qual versão do three.js o livro Discover three.js usa, comparada com a versão do meu projeto.
- Se o comportamento padrão sem luz (cor chapada) descrito num artigo antigo do web.dev continua igual hoje.

Lab relacionado: [lab-01](../../../lab-01/README.pt-BR.md)
