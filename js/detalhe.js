const detalheProduto = document.getElementById("detalhe-produto");

function pegarSlug() {
    const params = new URLSearchParams(window.location.search);
    return params.get("produto");
}

async function buscarProdutos() {
    try {
        const resposta = await fetch("../assets/data/produtos.json");
        const produtos = await resposta.json();
        const slug = pegarSlug();
        const produto = produtos.find(p => p.slug === slug);

        if (!produto) {
            detalheProduto.innerHTML = "<p>Produto não encontrado</p>";
            return;
        }

        mostrarDetalhes(produto);
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
        detalheProduto.innerHTML = "<p>Erro ao carregar produto</p>";
    }
}

function mostrarDetalhes(produto) {
    const numeroWhatsApp = "5531975548107";
    const mensagem = `Olá! Tenho interesse no produto "${produto.nome}". Pode me dar mais informações?`;
    const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

    detalheProduto.innerHTML = `
        <div class="row g-4">
            
            <div class="col-md-6">
                <div class="card p-3 shadow">
                    <img class="img-fluid" src="../${produto.imagem}" alt="${produto.nome}">
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-4 shadow">
                    <h1>${produto.nome}</h1>
                    <p>${produto.descricao}</p>

                    <h3 class="text-success">
                        ${produto.preco.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                        })}
                    </h3>

                    <a href="${linkWhatsApp}" target="_blank" class="btn btn-success mb-2">
                        Falar no WhatsApp
                    </a>

                    <a href="../index.html" class="btn btn-outline-secondary">
                        Voltar
                    </a>
                </div>
            </div>

        </div>
    `;

    document.title = `${produto.nome} | Vchipado Company`;

    const metaDescription = document.querySelector("meta[name='description']");
    if (metaDescription) {
        metaDescription.setAttribute("content", produto.descricao);
    }
}

document.addEventListener("DOMContentLoaded", buscarProdutos);