# Setup: npm, importmap and modules

[Português](notes.pt-BR.md)

Date: 2026-12-16.

## npm

npm is the JavaScript package manager, similar to pip in Python. It downloads libraries from a public registry and installs them in the project. It comes with Node.js.

- `package.json`: the list of what the project uses, with each version (like `requirements.txt`).
- `package-lock.json`: stores the exact version that was installed, so everyone gets the same result.
- `node_modules`: the folder where the libraries live. It is heavy, it does not go to GitHub, and it can be recreated any time.

three.js uses 0.xxx numbering and changes a lot between versions, so old tutorial code may not work the same. On 2026-12-16 the latest version on npm was 0.187.0 (published on 2026-10-30). In `package.json` it shows something like `"three": "^0.187.0"`. The `^` means "accept compatible updates". I think that, for versions starting with 0, this accepts only 0.187.x, but I have not confirmed that rule.

Commands I know:

- `npm install three`: installs three.js and records it in `package.json`.
- `npm ls three`: shows the installed version.
- `npm view three version`: shows the newest version that exists in the registry.

## Importmap and modules

The browser only understands addresses (URLs). The code writes `import ... from "three"`, and `"three"` is just a name. The importmap is a dictionary that says where that name is:

```json
{ "imports": { "three": "./node_modules/three/build/three.module.js" } }
```

The outer key is the main object. `"imports"` is a key with a fixed name, which the browser requires. Inside it, `"three"` is the key (the name the code uses) and the path is the value. More libraries would be more lines there.

There are two different scripts. The importmap does not even run, it is just configuration the browser reads. The script with `type="module"` and `src="./main.js"` says the file is a module, which turns on the word `import` inside it. Without that, `import` gives a syntax error. The chain is: `main.js` asks for `"three"` by name, the browser checks the table, finds the path and downloads the file.

The line at the top of `main.js`:

```js
import * as THREE from "three";
```

It means: import everything three.js offers and make it available under the name `THREE`. That is why the code uses `THREE.Scene`, `THREE.PerspectiveCamera`, and so on. It is similar to Python's `import`, but the browser has no folder of installed packages, so the importmap plays that role.

The old way was a `script` tag that created a global `THREE` variable. That format was dropped in newer versions. I think it was around version 160, but I did not confirm the number.

In my lab the importmap points to `node_modules`. So I have to open the site through a local server, not by double clicking the HTML, because modules do not load straight from a file. To publish, there are two options: ship the `node_modules` folder along, or point to a CDN (an address on the internet, which depends on internet access and on the version written in the URL). For client sites the idea is to use a bundler like Vite, which packs everything into an optimized bundle. That goes to the performance area.

Related lab: [lab-01](../../../lab-01/README.md), [lab-02](../../../lab-02/README.md)
