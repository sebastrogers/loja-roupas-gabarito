// Etapa 22: a vitrine busca os produtos na API (Aula 13)
const API = "http://127.0.0.1:8000";

let produtos = [];          // agora vem da API

const vitrine = document.querySelector("#vitrine");
const busca = document.querySelector("#busca");

function montarCard(p) {
  const art = document.createElement("article");
  art.innerHTML = `<h3>${p.nome}</h3>
                   <p>Tamanho ${p.tamanho}</p>
                   <p><strong>R$ ${p.preco.toFixed(2)}</strong></p>`;
  return art;
}

function desenhar(lista) {
  vitrine.innerHTML = "";
  lista.forEach(p => vitrine.append(montarCard(p)));
}

async function carregar() {
  const resposta = await fetch(`${API}/produtos`);
  produtos = await resposta.json();
  desenhar(produtos);
}

busca.addEventListener("input", (e) => {
  const termo = e.target.value.toLowerCase();
  desenhar(produtos.filter(p => p.nome.toLowerCase().includes(termo)));
});

carregar();
