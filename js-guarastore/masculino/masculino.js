
// =====================================
// MENU MOBILE
// =====================================

const botaoMenu = document.getElementById("menu-mobile");
const menuNavegacao = document.getElementById("menu-navegacao");

if (botaoMenu && menuNavegacao) {

    botaoMenu.addEventListener("click", function () {

        menuNavegacao.classList.toggle("ativo");

        const icone = botaoMenu.querySelector("i");

        if (icone) {
            if (menuNavegacao.classList.contains("ativo")) {
                icone.classList.replace("fa-bars", "fa-xmark");
            } else {
                icone.classList.replace("fa-xmark", "fa-bars");
            }
        }

    });

    const linksMenu = menuNavegacao.querySelectorAll("a");

    linksMenu.forEach(function (link) {
        link.addEventListener("click", function () {
            menuNavegacao.classList.remove("ativo");

            const icone = botaoMenu.querySelector("i");

            if (icone) {
                icone.classList.replace("fa-xmark", "fa-bars");
            }
        });
    });

}


// =====================================
// ADICIONAR AO CARRINHO
// =====================================

let quantidadeCarrinho = 0;

const contadorCarrinho = document.getElementById("contador-carrinho");
const botoesCarrinho = document.querySelectorAll(".botao-carrinho");

if (contadorCarrinho) {
    contadorCarrinho.textContent = quantidadeCarrinho;
}

botoesCarrinho.forEach(function (botao) {

    botao.addEventListener("click", function () {

        quantidadeCarrinho++;

        if (contadorCarrinho) {
            contadorCarrinho.textContent = quantidadeCarrinho;
        }

        const textoOriginal = botao.innerHTML;

        botao.innerHTML = '<i class="fa-solid fa-check"></i> Adicionado!';
        botao.classList.add("adicionado");

        botao.disabled = true;

        setTimeout(function () {
            botao.innerHTML = textoOriginal;
            botao.classList.remove("adicionado");
            botao.disabled = false;
        }, 1200);

    });

});


// =====================================
// FAVORITOS
// =====================================

const botoesFavoritos = document.querySelectorAll(".favoritar");

botoesFavoritos.forEach(function (botao) {

    botao.setAttribute("aria-pressed", "false");

    botao.addEventListener("click", function () {

        const icone = botao.querySelector("i");

        if (!icone) return;

        const estaFavoritado = icone.classList.contains("fa-solid");

        if (estaFavoritado) {

            icone.classList.replace("fa-solid", "fa-regular");
            botao.style.color = "#2D1B10";
            botao.setAttribute("aria-pressed", "false");

        } else {

            icone.classList.replace("fa-regular", "fa-solid");
            botao.style.color = "#F15A24";
            botao.setAttribute("aria-pressed", "true");

        }

    });

});


// =====================================
// PESQUISA DE PRODUTOS
// =====================================

const formularioPesquisa = document.getElementById("form-pesquisa");
const campoPesquisa = document.getElementById("pesquisa");

if (formularioPesquisa && campoPesquisa) {

    formularioPesquisa.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const pesquisa = campoPesquisa.value
            .trim()
            .toLowerCase();

        const produtos = document.querySelectorAll(".produto-card");

        let encontrouProduto = false;

        produtos.forEach(function (produto) {

            const nome = produto.querySelector("h3");
            const categoria = produto.querySelector(".categoria-produto");

            const textoNome = nome ? nome.textContent.toLowerCase() : "";
            const textoCategoria = categoria ? categoria.textContent.toLowerCase() : "";

            const corresponde =
                textoNome.includes(pesquisa) ||
                textoCategoria.includes(pesquisa);

            produto.style.display = corresponde ? "" : "none";

            if (corresponde) {
                encontrouProduto = true;
            }

        });

        if (pesquisa !== "") {
            document.getElementById("produtos").scrollIntoView({
                behavior: "smooth"
            });
        }

        if (!encontrouProduto && pesquisa !== "") {
            alert("Nenhum produto encontrado.");
        }

    });

}


// =====================================
// ORDENAÇÃO DOS PRODUTOS
// =====================================

const seletorOrdenacao = document.getElementById("ordenacao");
const gradeProdutos = document.querySelector(".grade-produtos");

if (seletorOrdenacao && gradeProdutos) {

    const produtos = Array.from(
        gradeProdutos.querySelectorAll(".produto-card")
    );

    produtos.forEach(function (produto, indice) {
        produto.dataset.posicaoOriginal = indice;
    });

    seletorOrdenacao.addEventListener("change", function () {

        const produtosAtuais = Array.from(
            gradeProdutos.querySelectorAll(".produto-card")
        );

        produtosAtuais.sort(function (a, b) {

            const precoA = Number(
                a.querySelector(".produto-info strong").textContent
                    .replace("R$", "")
                    .replace(/\./g, "")
                    .replace(",", ".")
            );

            const precoB = Number(
                b.querySelector(".produto-info strong").textContent
                    .replace("R$", "")
                    .replace(/\./g, "")
                    .replace(",", ".")
            );

            if (seletorOrdenacao.value === "menor") {
                return precoA - precoB;
            }

            if (seletorOrdenacao.value === "maior") {
                return precoB - precoA;
            }

            return Number(a.dataset.posicaoOriginal) -
                   Number(b.dataset.posicaoOriginal);

        });

        produtosAtuais.forEach(function (produto) {
            gradeProdutos.appendChild(produto);
        });

    });

}
