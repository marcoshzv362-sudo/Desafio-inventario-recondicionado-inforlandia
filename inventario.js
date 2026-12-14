// =============================================================
//  Inventário de Desktops recondicionados – Inforlandia
//  Grupo: ___   Elementos: ____________________________
//  Correr no terminal, dentro desta pasta:  node inventario.js
// =============================================================

const fs = require("fs");

const FICHEIRO_INVENTARIO = "dados/inventario.csv";
const FICHEIRO_EXPORTACAO = "exportacao/kuantokusta.json";
const N_TESTES = 3; // quantos desktops a equipa testa hoje

// Cada desktop é um objeto com estas propriedades:
// { id, marca, modelo, processador, discoGB, grau, preco, stock, estado }

// ------------------------------------------------------------
// PARTE A – Ler o inventário (ficheiro CSV)
// ------------------------------------------------------------

// Lê o ficheiro CSV e devolve uma lista (array) de objetos.
function lerInventario(caminho) {
  const inventario = [];
  // TODO 1: ler o ficheiro com fs.readFileSync(caminho, "utf-8")
  // TODO 2: partir o texto em linhas com .trim().split("\n")
  // TODO 3: percorrer as linhas a partir da 1 (a linha 0 é o cabeçalho)
  // TODO 4: partir cada linha com .trim().split(";") e criar o objeto desktop
  //         Atenção: discoGB, preco e stock são números → Number(...)
  // TODO 5: acrescentar o objeto à lista com push
  return inventario;
}

// Já feito: mostra um desktop numa linha da consola.
function mostrarEquipamento(e) {
  console.log(`  ${e.id} | ${e.marca} ${e.modelo} | ${e.processador} | ${e.discoGB} GB | Grau ${e.grau} | ${e.preco} € | stock ${e.stock} | ${e.estado}`);
}

// Já feito: mostra um título e todos os desktops de uma lista.
function mostrarLista(titulo, lista) {
  console.log(`\n${titulo} (${lista.length})`);
  for (let i = 0; i < lista.length; i++) {
    mostrarEquipamento(lista[i]);
  }
}

// ------------------------------------------------------------
// PARTE B – Registar desktops
// ------------------------------------------------------------

// Devolve o desktop com este id, ou null se não existir.
function procurarPorId(inventario, id) {
  // TODO: percorrer a lista com um for e devolver o desktop com este id
  return null;
}

// Acrescenta um desktop novo. Recusa ids repetidos. Devolve true ou false.
function registarEquipamento(inventario, novo) {
  // TODO 1: se procurarPorId encontrar o id, mostrar um erro e devolver false
  // TODO 2: pôr novo.estado = "Por testar", fazer push e devolver true
  return false;
}

// ------------------------------------------------------------
// PARTE C – Pesquisar
// ------------------------------------------------------------

// Devolve os desktops cujo processador contém o texto (sem distinguir maiúsculas).
function pesquisarPorProcessador(inventario, texto) {
  const resultado = [];
  // TODO: percorrer o inventário e fazer push dos desktops cujo processador contém o texto
  //       Dica: e.processador.toLowerCase().includes(texto.toLowerCase())
  return resultado;
}

// ------------------------------------------------------------
// PARTE D – Ordenar por preço (do mais barato para o mais caro)
// ------------------------------------------------------------

// Ordena uma CÓPIA da lista (a original fica igual) e devolve a cópia.
function ordenarPorPreco(lista) {
  const copia = lista.slice(); // nova lista, mas com os mesmos apontadores
  for (let i = 0; i < copia.length - 1; i++) {
    for (let j = 0; j < copia.length - 1 - i; j++) {
      // TODO: se o preço de copia[j] for maior que o de copia[j + 1],
      //       trocar as duas posições com uma variável aux
    }
  }
  return copia;
}

// ------------------------------------------------------------
// PARTE E – Fila de testes (lista ligada)
// ------------------------------------------------------------
// Cada nó: { equipamento: <apontador para o desktop do inventário>, proximo: <nó seguinte ou null> }

// Já feito: cria uma fila vazia.
function criarFila() {
  return { cabeca: null };
}

// Acrescenta um desktop no FIM da fila.
function entrarNaFila(fila, equipamento) {
  const novo = { equipamento: equipamento, proximo: null };
  // TODO 1: se a fila estiver vazia (cabeca === null), o novo nó passa a ser a cabeça
  // TODO 2: senão, seguir as setas com um while até ao último nó (proximo === null)
  //         e ligar o último nó ao novo
}

// Tira o PRIMEIRO da fila, marca-o como "Pronto" e devolve-o (ou null se a fila estiver vazia).
function tratarProximo(fila) {
  // TODO: se a fila estiver vazia, devolver null;
  //       senão, guardar a cabeça, fazer a cabeça avançar para o próximo,
  //       pôr estado = "Pronto" no desktop do nó retirado e devolvê-lo
  return null;
}

// Mostra a fila assim:  DK-003 → DK-006 → DK-009 → null
function mostrarFila(fila) {
  let texto = "";
  // TODO: percorrer a fila com um while e juntar ao texto o id de cada desktop seguido de " → "
  console.log(`\nFila de testes: ${texto}null`);
}

// ------------------------------------------------------------
// PARTE F – Exportar para o marketplace (ficheiro JSON)
// ------------------------------------------------------------

// Grava só os desktops "Pronto" com stock > 0. Devolve quantos exportou.
function exportarMarketplace(caminho, inventario) {
  const produtos = [];
  // TODO 1: para cada desktop "Pronto" com stock > 0, fazer push de um objeto
  //         { sku, titulo, preco, stock }  (titulo = marca + modelo + processador + disco)
  // TODO 2: gravar com fs.writeFileSync(caminho, JSON.stringify(produtos, null, 2), "utf-8")
  return produtos.length;
}

// Volta a LER o ficheiro exportado e devolve quantos desktops lá estão.
function verificarExportacao(caminho) {
  // TODO: ler o ficheiro, transformar com JSON.parse e devolver o tamanho da lista
  return 0;
}

// ============================================================
// PROGRAMA PRINCIPAL (não é preciso mudar, só completar os 3 desktops novos)
// ============================================================

console.log("=== Inventário de Desktops recondicionados – Inforlandia ===");

// A. Ler o inventário
const inventario = lerInventario(FICHEIRO_INVENTARIO);
console.log(`Desktops lidos do ficheiro: ${inventario.length}`);

// B. Registar 3 desktops novos (escolham modelos reais, por exemplo na EliteDigital)
console.log("\nRegisto de desktops:");
registarEquipamento(inventario, { id: "DK-017", marca: "", modelo: "", processador: "", discoGB: 0, grau: "A", preco: 0, stock: 1 }); // TODO: completar
registarEquipamento(inventario, { id: "DK-018", marca: "", modelo: "", processador: "", discoGB: 0, grau: "A", preco: 0, stock: 1 }); // TODO: completar
registarEquipamento(inventario, { id: "DK-019", marca: "", modelo: "", processador: "", discoGB: 0, grau: "A", preco: 0, stock: 1 }); // TODO: completar
// Este tem de ser recusado (o id já existe):
registarEquipamento(inventario, { id: "DK-001", marca: "Teste", modelo: "Repetido", processador: "x", discoGB: 0, grau: "A", preco: 100, stock: 1 });
console.log(`Total no inventário: ${inventario.length}`);

// C. Pesquisar
const resultado = pesquisarPorProcessador(inventario, "i5");
mostrarLista("Desktops com processador i5", resultado);

// C. Apontadores: mudar o preço no resultado da pesquisa...
if (resultado.length > 0) {
  const escolhido = resultado[0];
  escolhido.preco = escolhido.preco - 10;
  const noInventario = procurarPorId(inventario, escolhido.id);
  console.log("\nApontadores:");
  console.log(`  Preço no resultado da pesquisa: ${escolhido.preco} €`);
  console.log(`  Preço no inventário: ${noInventario ? noInventario.preco : "?"} €`);
  console.log(`  É o mesmo objeto? ${escolhido === noInventario}`);
}

// D. Ordenar
const ordenados = ordenarPorPreco(inventario);
mostrarLista("Os 5 desktops mais baratos", ordenados.slice(0, 5));
console.log(`  O inventário original continua a começar em: ${inventario.length > 0 ? inventario[0].id : "?"}`);

// E. Fila de testes (lista ligada)
const fila = criarFila();
for (let i = 0; i < inventario.length; i++) {
  if (inventario[i].estado === "Por testar") {
    entrarNaFila(fila, inventario[i]);
  }
}
mostrarFila(fila);
console.log(`\nA equipa testa ${N_TESTES} desktops:`);
for (let i = 0; i < N_TESTES; i++) {
  const testado = tratarProximo(fila);
  if (testado !== null) {
    console.log(`  Testado: ${testado.id} ${testado.marca} ${testado.modelo} → ${testado.estado}`);
  }
}
mostrarFila(fila);

// F. Exportar e verificar
fs.mkdirSync("exportacao", { recursive: true });
const exportados = exportarMarketplace(FICHEIRO_EXPORTACAO, inventario);
const lidos = verificarExportacao(FICHEIRO_EXPORTACAO);
console.log(`\nExportados para ${FICHEIRO_EXPORTACAO}: ${exportados}`);
console.log(`Lidos de volta do ficheiro: ${lidos}`);
console.log(exportados === lidos && exportados > 0 ? "Exportação verificada ✔" : "Exportação com problemas ✘");
