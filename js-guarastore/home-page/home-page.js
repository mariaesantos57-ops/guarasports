// MENU MOBILE

const botaoMenu = document.getElementById("menu-mobile");
const menuNavegacao = document.getElementById("menu-navegacao");

if (botaoMenu && menuNavegacao) {
    botaoMenu.addEventListener("click", function () {
        const menuAberto = menuNavegacao.classList.toggle("ativo");

        botaoMenu.setAttribute("aria-expanded", menuAberto);

        const icone = botaoMenu.querySelector("i");

        if (icone) {
            icone.classList.toggle("fa-bars", !menuAberto);
            icone.classList.toggle("fa-xmark", menuAberto);
        }
    });
}


// FECHAR MENU AO CLICAR EM UM LINK

const linksMenu = document.querySelectorAll(".menu-navegacao a");

linksMenu.forEach(function (link) {
    link.addEventListener("click", function () {

        if (menuNavegacao) {
            menuNavegacao.classList.remove("ativo");
        }

        if (botaoMenu) {
            botaoMenu.setAttribute("aria-expanded", "false");

            const icone = botaoMenu.querySelector("i");

            if (icone) {
                icone.classList.remove("fa-xmark");
                icone.classList.add("fa-bars");
            }
        }
    });
});


// ADICIONAR PRODUTOS AO CARRINHO

let quantidadeCarrinho = 0;

const contadorCarrinho = document.getElementById("contador-carrinho");
const botoesCarrinho = document.querySelectorAll(".botao-carrinho");

botoesCarrinho.forEach(function (botao) {

    botao.addEventListener("click", function () {

        quantidadeCarrinho++;

        if (contadorCarrinho) {
            contadorCarrinho.textContent = quantidadeCarrinho;
        }

        const htmlOriginal = botao.innerHTML;

        botao.innerHTML = '<i class="fa-solid fa-check"></i> Adicionado!';

        botao.classList.add("adicionado");

        setTimeout(function () {
            botao.innerHTML = htmlOriginal;
            botao.classList.remove("adicionado");
        }, 1500);

    });

});


// FAVORITAR PRODUTOS

const botoesFavoritos = document.querySelectorAll(".favoritar");

botoesFavoritos.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const icone = botao.querySelector("i");

        if (icone) {

            const favoritado = icone.classList.toggle("fa-solid");

            icone.classList.toggle("fa-regular", !favoritado);

            icone.style.color = favoritado ? "#F15A24" : "#2D1B10";

            botao.setAttribute("aria-pressed", favoritado);
        }

    });

});


// PESQUISA DE PRODUTOS

const formularioPesquisa = document.getElementById("form-pesquisa");

if (formularioPesquisa) {

    formularioPesquisa.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const campoPesquisa = document.getElementById("pesquisa");

        const termo = campoPesquisa
            ? campoPesquisa.value.trim().toLowerCase()
            : "";

        const produtos = document.querySelectorAll(".produto-card");

        produtos.forEach(function (produto) {

            const nomeEl = produto.querySelector("h3");

            const categoriaEl = produto.querySelector(".categoria-produto");

            const nome = nomeEl
                ? nomeEl.textContent.toLowerCase()
                : "";

            const categoria = categoriaEl
                ? categoriaEl.textContent.toLowerCase()
                : "";

            if (nome.includes(termo) || categoria.includes(termo)) {
                produto.style.display = "";
            } else {
                produto.style.display = "none";
            }

        });

        const secaoProdutos = document.getElementById("lancamentos");

        if (secaoProdutos) {
            secaoProdutos.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

}


// NEWSLETTER

const formularioNewsletter = document.getElementById("form-newsletter");

const mensagemNewsletter = document.getElementById("mensagem-newsletter");

if (formularioNewsletter) {

    formularioNewsletter.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const campoEmail = document.getElementById("email-newsletter");

        const email = campoEmail
            ? campoEmail.value.trim()
            : "";

        if (email && mensagemNewsletter) {

            mensagemNewsletter.textContent =
                "Cupom enviado com sucesso para o seu e-mail!";

            formularioNewsletter.reset();

            setTimeout(function () {
                mensagemNewsletter.textContent = "";
            }, 4000);

        }

    });


// ADICIONAR PRODUTOS AO CARRINHO

document.addEventListener("click", function(event) {

    const botao = event.target.closest(".botao-carrinho");

    if (!botao) return;

    const produto = botao.closest(".produto-card");

    if (!produto) return;

    const nome = produto.querySelector(".produto-info h3")?.textContent.trim();

    const precoTexto = produto.querySelector(".produto-info strong")?.textContent || "";

const caminhoImagem = produto.querySelector(".produto-imagem img")?.getAttribute("src");
const imagem = caminhoImagem ? new URL(caminhoImagem, document.baseURI).href : "";

    if (!nome || !precoTexto || !imagem) return;

    const preco = Number(
        precoTexto.replace(/[^\d,]/g, "").replace(",", ".")
    );

    if (!preco || !Number.isFinite(preco)) return;

    let carrinho = JSON.parse(
        localStorage.getItem("guaraCarrinho")
    ) || [];

    const produtoExistente = carrinho.find(item => item.nome === nome);

    if (produtoExistente) {

        produtoExistente.quantidade++;

    } else {

        carrinho.push({
            nome: nome,
            preco: preco,
            imagem: imagem,
            quantidade: 1
        });

    }

    localStorage.setItem(
        "guaraCarrinho",
        JSON.stringify(carrinho)
    );

});


}