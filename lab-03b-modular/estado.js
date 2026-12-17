// Estado compartilhado: a ponte entre o scroll e o 3D.
// Só o scroll.js escreve; o loop.js só lê.

export const estado = { progresso: 0 }; // vai de 0 a 1
