
document.addEventListener("DOMContentLoaded", function () {

    const produto = {
        id: 1,
        nome: "Camiseta Dry Fit",
        preco: 119.90,
        imagem: "../imagens-2/MASCULINO.jpg"
    };

    const CHAVE_CARRINHO = "guaraCarrinho";

    let tamanhoSelecionado = "";
    let quantidade = 1;

    const botoesTamanho = document.querySelectorAll(".tamanho");
    const textoTamanho = document.getElementById("tamanho-escolhido");
    const textoQuantidade = document.getElementById("quantidade");

    const botaoDiminuir = document.getElementById("diminuir");
    const botaoAumentar = document.getElementById("aumentar");
    const botaoAdicionar = document.getElementById("adicionar-carrinho");
    const botaoComprar = document.getElementById("comprar-agora");
    const contadorCarrinho = document.getElementById("contador-carrinho");

    function obterCarrinho() {
        try {
            const dados = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
            return Array.isArray(dados) ? dados : [];
        } catch {
            return [];
        }
    }

    function atualizarContador() {
        const carrinho = obterCarrinho();

        const total = carrinho.reduce((soma, item) => {
            return soma + (Number(item.quantidade) || 0);
        }, 0);

        if (contadorCarrinho) {
            contadorCarrinho.textContent = total;
        }
    }

    botoesTamanho.forEach(botao => {
        botao.addEventListener("click", function () {

            botoesTamanho.forEach(item =>
                item.classList.remove("selecionado")
            );

            botao.classList.add("selecionado");
            tamanhoSelecionado = botao.dataset.tamanho;

            if (textoTamanho) {
                textoTamanho.textContent = tamanhoSelecionado;
            }
        });
    });

    if (botaoDiminuir) {
        botaoDiminuir.addEventListener("click", function () {
            if (quantidade > 1) {
                quantidade--;
                textoQuantidade.textContent = quantidade;
            }
        });
    }

    if (botaoAumentar) {
        botaoAumentar.addEventListener("click", function () {
            quantidade++;
            textoQuantidade.textContent = quantidade;
        });
    }

    function adicionarProduto() {

        if (!tamanhoSelecionado) {
            alert("Por favor, selecione um tamanho antes de continuar.");
            return false;
        }

        const carrinho = obterCarrinho();

        const produtoExistente = carrinho.find(item =>
            Number(item.id) === produto.id &&
            item.tamanho === tamanhoSelecionado
        );

        if (produtoExistente) {
            produtoExistente.quantidade =
                (Number(produtoExistente.quantidade) || 0) + quantidade;
        } else {
            carrinho.push({
                ...produto,
                tamanho: tamanhoSelecionado,
                quantidade: quantidade
            });
        }

        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));

        atualizarContador();

        return true;
    }

    if (botaoAdicionar) {
        botaoAdicionar.addEventListener("click", function () {
            if (adicionarProduto()) {
                alert("Produto adicionado ao carrinho!");
            }
        });
    }

    if (botaoComprar) {
        botaoComprar.addEventListener("click", function () {
            if (adicionarProduto()) {
                window.location.href = "../carrinho/carrinho.html";
            }
        });
    }

    atualizarContador();

});
