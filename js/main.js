const listaProdutos = document.getElementById("lista-produtos");
const formPesquisa = document.getElementById("form-pesquisa");
const campoPesquisa = document.getElementById("campo-pesquisa");

let produtos = [];

async function buscarProdutos() {
    try {
        const resposta = await fetch("assets/data/produtos.json");
        produtos = await resposta.json();
        mostrarProdutos(produtos);
    } catch (erro) {
        listaProdutos.innerHTML = "<p>Erro ao carregar produtos.</p>";
        console.error(erro);
    }
}

function mostrarProdutos(lista) {
    listaProdutos.innerHTML = "";

    if (lista.length === 0) {
        listaProdutos.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    lista.forEach(produto => {
        const card = document.createElement("div");
        card.classList.add("col-md-4");

        card.innerHTML = `
        <div class="card h-100">
            <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}" style="height:250px; object-fit:cover;">
            
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${produto.nome}</h5>
                
                <p class="card-text">
                    ${produto.descricao.length > 50 
                        ? produto.descricao.substring(0, 50) + "..." 
                        : produto.descricao}
                </p>

                <p class="fs-4 fw-bold text-success">
                    R$ ${produto.preco.toFixed(2)}
                </p>

                <div class="mt-auto">
                    <button class="btn btn-outline-light w-100 mb-2 btn-detalhes">
                        Ver detalhes
                    </button>
                    <button class="btn btn-success w-100">
                        Comprar
                    </button>
                </div>
            </div>
        </div>
        `;

        const botaoDetalhes = card.querySelector(".btn-detalhes");
        botaoDetalhes.addEventListener("click", () => {
            window.location.href = `pages/detalhe.html?produto=${produto.slug}`;
        });

        listaProdutos.appendChild(card);
    });
}

// 🔍 Pesquisa funcionando
formPesquisa.addEventListener("submit", (e) => {
    e.preventDefault();

    const termo = campoPesquisa.value.toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo) ||
        produto.descricao.toLowerCase().includes(termo)
    );

    mostrarProdutos(filtrados);
});

document.addEventListener("DOMContentLoaded", () => {
    buscarProdutos();
});