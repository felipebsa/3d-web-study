# Roadmap

[English](ROADMAP.md)

Os temas que eu quero estudar, por área e nível. Eu começo pelo básico de Three.js e pela bolinha quicando, depois GSAP e scroll, depois Blender pra web, e lugares reais por último. Performance vai junto com tudo, porque eu testo no celular desde o primeiro projeto. As anotações só existem depois que eu estudo cada tema, então não tem link aqui. Quando eu termino um, marco aqui e coloco a anotação na tabela do README.

As perguntas embaixo de cada tema são o que eu quero conseguir responder com as minhas palavras.

## Three.js

### Nível 1: básico

- [x] Cena, câmera, renderizador e o loop de renderização
  - O que a cena, a câmera e o renderizador fazem cada um?
  - O que é o loop de renderização e por que a página redesenha várias vezes por segundo?
  - Como eu ajusto o canvas quando a janela muda de tamanho?
- [x] Malhas, materiais e luzes
  - Do que uma malha é feita?
  - O que a rugosidade e a metalicidade mudam?
  - Qual a diferença entre luz ambiente, direcional e pontual?
- [ ] Sombras e iluminação de ambiente (sombras feitas, HDRI pendente)
  - [x] Sombras
  - [ ] HDRI pendente
  - O que uma luz, um objeto e um chão precisam cada um pra projetar e receber sombra?
  - O que é um HDRI e como ele ilumina uma cena?
  - Por que um objeto sem sombra parece que tá flutuando?

### Nível 2: intermediário

- [ ] Carregando um modelo glb
  - O que é glTF e por que ele é o formato da web?
  - Como eu acho uma parte do modelo pelo nome?
  - O que quebra quando a escala ou a origem do modelo tá errada?
- [ ] Animando objetos
  - Como eu movo um objeto usando o tempo entre os quadros?
  - O que faz um quique parecer pesado em vez de robótico?
  - Como eu agrupo objetos pra eles se moverem juntos?
- [ ] Revisando Three.js gerado por IA
  - A cena libera o que não usa mais?
  - Ela mantém uma taxa de quadros estável no celular?
  - Eu ainda consigo mexer quando o cliente pedir uma coisa nova?
  - O que entra no meu checklist de revisão de código 3D?

### Nível 3: avançado

- [ ] React Three Fiber
  - O que o React Three Fiber acrescenta ao Three.js?
  - Quando o Three.js puro já basta?
  - Como os dois se encaixam num site Next.js?

## GSAP e scroll

### Nível 1: básico

- [ ] Progresso do scroll e ScrollTrigger
  - Como a posição do scroll vira um número de 0 a 1?
  - O que o scrub e o pin fazem?
  - O que significam start e end?
- [ ] Timelines e easing
  - O que é uma timeline e como eu coloco as coisas nela?
  - Como o easing muda a sensação de um movimento?
  - Quando o CSS já basta?

### Nível 2: intermediário

- [ ] Scroll controlando a câmera 3D
  - Como eu ligo o progresso do scroll à posição da câmera?
  - Como eu planejo o scroll em seções, com a porcentagem, a câmera e o que cada peça faz?
  - Como eu mantenho as seções de texto e o canvas em sincronia?
- [ ] Scroll suave
  - Por que o scroll suave precisa ficar sincronizado com o GSAP e com o loop de renderização?
  - O que quebra quando não tá sincronizado?

### Nível 3: avançado

- [ ] Coreografia com vários objetos
  - Como eu movo várias peças numa timeline só?
  - Como o parentesco entre objetos faz uma peça andar junto com um caminhão em movimento?
  - Como eu testo uma seção de cada vez?

## Blender pra web

### Nível 1: básico

- [ ] Modelando painéis simples e low poly
  - Como eu modelo um painel como uma caixa fina com a escala certa?
  - Quais modificadores economizam mais tempo, tipo array, bevel e boolean?
  - Como eu nomeio e separo as partes pra animar uma por uma?
- [ ] Exportando um glb
  - Quais configurações de exportação importam pra web?
  - Como eu confiro que os nomes, a escala e a origem sobreviveram à exportação?

### Nível 2: intermediário

- [ ] UVs, texturas e luz gravada
  - O que é um mapa UV?
  - O que o bake faz e o que não dá pra gravar em peças que se mexem?
  - Que tamanho de textura é suficiente?
- [ ] Bibliotecas e IA como ponto de partida
  - Quais bibliotecas são grátis pra uso comercial e como eu confiro uma licença?
  - O que eu arrumo num modelo do Meshy antes de usar?
  - Como eu misturo peças de fontes diferentes e mantenho um estilo só?

### Nível 3: avançado

- [ ] Otimizando um modelo
  - Como eu reduzo polígonos e tamanho de textura sem estragar o visual?
  - Como eu comprimo um glb?
  - Qual é um bom tamanho de modelo na página de um cliente?

## Performance

### Nível 1: básico

- [ ] Orçamento de performance pra 3D
  - Quão pesados podem ser o modelo e as texturas na página de um cliente?
  - Como eu meço a taxa de quadros e o tempo de carregamento?
  - Como eu carrego o 3D só quando precisa?

### Nível 2: intermediário

- [ ] Celular e fallbacks
  - Como eu testo num celular fraco?
  - Qual é o fallback quando o aparelho não consegue renderizar a cena?
  - Como eu respeito a configuração de movimento reduzido?
- [ ] 3D e SEO
  - Como um 3D pesado afeta o carregamento e a posição no buscador?
  - Qual conteúdo fica em HTML puro pro buscador conseguir ler?

## Lugares reais

### Nível 2: intermediário

- [ ] Escaneando um lugar real
  - Como eu capturo um lugar com o celular?
  - Quão grandes são os arquivos e como eu faço eles carregarem no celular?
  - Quais são os limites dos planos grátis dos apps de captura?
- [ ] Google Photorealistic 3D Tiles
  - O que ele mostra e como o uso é cobrado?
  - Qual atribuição precisa aparecer na página?
  - De quem é a chave de API quando o site é pra um cliente?

### Nível 3: avançado

- [ ] Versões estilizadas de um lugar real
  - Como eu transformo um lugar numa cena low poly simples no Blender?
  - Quais detalhes valem manter pra as pessoas reconhecerem o lugar?
  - Quando isso é melhor que um escaneamento?

## Pra conferir depois

- O sinal e a faixa de valores típicos do bias.
- Se com +0.05 o chão inteiro ficava mesmo em sombra.
- Como as intensidades das luzes mudaram na versão nova do three.js.
- Se o `^` aceita só 0.187.x em versões que começam com 0.
- Em que versão o three.js abandonou o arquivo global `THREE` (acho que perto da 160).
- A opção "+Y Up" do exportador do Blender.
- O limite de 2 no pixel ratio.
- Se o `GLTFLoader` do three.js lê `EXT_texture_webp`.
- A versão do three.js usada no lab-03b (não atualizar no lab-04).
- A licença do GSAP num site de cliente.
