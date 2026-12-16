# Setup: npm, importmap e módulos

[English](notes.en.md)

Data: 2026-12-16.

## npm

O npm é o gerenciador de pacotes do JavaScript, parecido com o pip do Python. Ele baixa bibliotecas de um repositório público e instala no projeto. Vem junto com o Node.js.

- `package.json`: a lista do que o projeto usa, com a versão de cada coisa (parecido com o `requirements.txt`).
- `package-lock.json`: guarda a versão exata que foi instalada, pra todo mundo ter o mesmo resultado.
- `node_modules`: a pasta onde as bibliotecas ficam. É pesada, não sobe pro GitHub e dá pra recriar a qualquer hora.

O three.js usa numeração 0.xxx e muda bastante entre versões, então código de tutorial antigo pode não funcionar igual. Em 2026-12-16 a versão mais recente no npm era a 0.187.0 (publicada em 2026-10-30). No `package.json` aparece algo como `"three": "^0.187.0"`. O `^` quer dizer "aceita atualização compatível". Acho que, em versões que começam com 0, isso aceita só 0.187.x, mas não confirmei essa regra.

Comandos que conheço:

- `npm install three`: instala o three.js e anota no `package.json`.
- `npm ls three`: mostra a versão instalada.
- `npm view three version`: mostra a versão mais nova que existe no repositório.

## Importmap e módulos

O navegador só entende endereços (URLs). O código escreve `import ... from "three"`, e `"three"` é só um nome. O importmap é um dicionário que diz onde esse nome está:

```json
{ "imports": { "three": "./node_modules/three/build/three.module.js" } }
```

A chave de fora é o objeto principal. `"imports"` é uma chave com nome fixo, que o navegador exige. Dentro dela, `"three"` é a chave (o nome que o código usa) e o caminho é o valor. Mais bibliotecas entrariam como mais linhas ali.

São dois scripts diferentes. O importmap nem roda, é só uma configuração que o navegador lê. O script com `type="module"` e `src="./main.js"` diz que o arquivo é um módulo, o que liga a palavra `import` dentro dele. Sem isso, o `import` dá erro de sintaxe. A cadeia é: o `main.js` pede `"three"` por nome, o navegador consulta a tabela, acha o caminho e baixa o arquivo.

A linha que aparece no começo do `main.js`:

```js
import * as THREE from "three";
```

Significa: importa tudo que o three.js oferece e deixa disponível com o nome `THREE`. Por isso o código usa `THREE.Scene`, `THREE.PerspectiveCamera`, e assim por diante. É parecido com o `import` do Python, só que no navegador não existe a pasta de pacotes instalados, então o importmap faz esse papel.

O jeito antigo era uma tag `script` que criava uma variável global `THREE`. Esse formato foi abandonado nas versões novas. Acho que foi por volta da versão 160, mas não confirmei o número.

No meu lab o importmap aponta pra `node_modules`. Então preciso abrir o site por um servidor local, e não clicando duas vezes no HTML, porque módulos não carregam direto de arquivo. Pra publicar, tem duas saídas: levar a pasta `node_modules` junto, ou apontar pra um CDN (um endereço na internet, que depende de internet e da versão escrita na URL). Pra site de cliente a ideia é usar um bundler como o Vite, que junta tudo num pacote otimizado. Isso fica pra área de performance.

Lab relacionado: [lab-01](../../../lab-01/README.pt-BR.md), [lab-02](../../../lab-02/README.pt-BR.md)
