// Estado compartilhado: a ponte entre o scroll e o 3D.
// Só o scroll.js escreve; o loop.js só lê.

export const estado = {
  progresso: 0, // vai de 0 a 1
  // true enquanto o progresso está no fim; volta a false quando ele desce do limiar,
  // e é isso que rearma o impacto para a próxima descida
  impactoDisparado: false,
  // Sobe 1 a cada impacto (cruzar o fim ou apertar I). Um contador, e não um "dispare agora",
  // porque quem lê não pode apagar o pedido: o loop só compara com o último valor que viu.
  contadorImpactos: 0,
};
