// Etapas 19 e 20: a vitrine desenhada por JavaScript, com busca (Aula 12)
const produtos = [
  { nome: "Camiseta básica", preco: 39.9,  tam: "M" },
  { nome: "Calça jeans",     preco: 129.9, tam: "G" },
  { nome: "Moletom",         preco: 159.9, tam: "P" }
];

const vitrine = document.querySelector("#vitrine");
const busca = document.querySelector("#busca");

function montarCard(p) {
  const art = document.createElement("article");
  art.innerHTML = `<h3>${p.nome}</h3>
                   <p>Tamanho ${p.tam}</p>
                   <p><strong>R$ ${p.preco.toFixed(2)}</strong></p>`;
  return art;
}

function desenhar(lista) {
  vitrine.innerHTML = "";
  lista.forEach(p => vitrine.append(montarCard(p)));
}

busca.addEventListener("input", (e) => {
  const termo = e.target.value.toLowerCase();
  desenhar(produtos.filter(p => p.nome.toLowerCase().includes(termo)));
});

desenhar(produtos);
