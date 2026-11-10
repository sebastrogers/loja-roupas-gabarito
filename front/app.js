// Etapas 22 e 24: a vitrine busca os produtos na API e mostra o que está acontecendo (Aula 13)
const API = "http://127.0.0.1:8000";

let produtos = [];          // agora vem da API

const vitrine = document.querySelector("#vitrine");
const busca = document.querySelector("#busca");
const estado = document.querySelector("#estado");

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
  estado.textContent = "Carregando produtos...";
  try {
    const resposta = await fetch(`${API}/produtos`);
    if (!resposta.ok) {
      throw new Error(`a API respondeu ${resposta.status}`);
    }
    produtos = await resposta.json();
    desenhar(produtos);
    estado.textContent = produtos.length === 0 ? "Nenhum produto cadastrado ainda." : "";
  } catch (erro) {
    estado.textContent = "Não foi possível falar com a API. Ela está ligada?";
    console.error(erro);
  }
}

busca.addEventListener("input", (e) => {
  const termo = e.target.value.toLowerCase();
  desenhar(produtos.filter(p => p.nome.toLowerCase().includes(termo)));
});

carregar();
