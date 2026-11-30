
document.addEventListener("DOMContentLoaded", function () {

    const CHAVE_CARRINHO = "guaraCarrinho";

    // RECUPERAR PRODUTOS
    function obterCarrinho() {
        try {
            const dados = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
            return Array.isArray(dados) ? dados : [];
        } catch (erro) {
            console.error("Erro ao recuperar carrinho:", erro);
            return [];
        }
    }

    let carrinho = obterCarrinho();

    // SALVAR CARRINHO
    function salvarCarrinho() {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    }

    // FORMATAR PREÇO
    function formatarPreco(valor) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // ATUALIZAR CARRINHO
    function atualizarCarrinho() {

        const lista = document.getElementById("lista-produtos");
        const vazio = document.getElementById("carrinho-vazio");
        const resumo = document.querySelector(".resumo-container");

        const subtotalElemento = document.getElementById("subtotal");
        const totalElemento = document.getElementById("total");
        const quantidadeElemento = document.getElementById("quantidade-itens");
        const contador = document.getElementById("contador-carrinho");

        if (!lista) return;

        lista.innerHTML = "";

        let subtotal = 0;
        let quantidadeTotal = 0;

        carrinho.forEach((produto, indice) => {

            const quantidade = Number(produto.quantidade) || 1;
            const preco = Number(produto.preco) || 0;

            subtotal += preco * quantidade;
            quantidadeTotal += quantidade;

            const item = document.createElement("div");
            item.className = "item-carrinho";

            const imagem = document.createElement("img");
            imagem.src = produto.imagem || "";
            imagem.alt = produto.nome || "Produto Guará";

            const areaImagem = document.createElement("div");
            areaImagem.className = "item-imagem";
            areaImagem.appendChild(imagem);

            imagem.onerror = function () {
                areaImagem.innerHTML = "Imagem indisponível";
            };

            const detalhes = document.createElement("div");
            detalhes.className = "item-detalhes";

            const categoria = document.createElement("p");
            categoria.className = "item-categoria";
            categoria.textContent = "GUARÁ COLLECTION";

            const nome = document.createElement("h3");
            nome.textContent = produto.nome || "Produto Guará";

            const precoElemento = document.createElement("p");
            precoElemento.className = "item-preco";
            precoElemento.textContent = formatarPreco(preco);

            const tamanho = document.createElement("p");
            tamanho.className = "item-tamanho";
            tamanho.textContent = produto.tamanho
                ? "Tamanho: " + produto.tamanho
                : "";

            const controle = document.createElement("div");
            controle.className = "item-quantidade";

            const diminuir = document.createElement("button");
            diminuir.type = "button";
            diminuir.textContent = "−";
            diminuir.addEventListener("click", () => alterarQuantidade(indice, -1));

            const numero = document.createElement("span");
            numero.textContent = quantidade;

            const aumentar = document.createElement("button");
            aumentar.type = "button";
            aumentar.textContent = "+";
            aumentar.addEventListener("click", () => alterarQuantidade(indice, 1));

            controle.append(diminuir, numero, aumentar);

            detalhes.append(categoria, nome, precoElemento, tamanho, controle);

            const acoes = document.createElement("div");
            acoes.className = "item-acoes";

            const totalProduto = document.createElement("strong");
            totalProduto.className = "item-total";
            totalProduto.textContent = formatarPreco(preco * quantidade);

            const remover = document.createElement("button");
            remover.type = "button";
            remover.className = "remover-item";
            remover.innerHTML = '<i class="fa-regular fa-trash-can"></i> Remover';
            remover.addEventListener("click", () => removerProduto(indice));

            acoes.append(totalProduto, remover);

            item.append(areaImagem, detalhes, acoes);
            lista.appendChild(item);
        });

        if (subtotalElemento) subtotalElemento.textContent = formatarPreco(subtotal);
        if (totalElemento) totalElemento.textContent = formatarPreco(subtotal);

        if (contador) contador.textContent = quantidadeTotal;

        if (quantidadeElemento) {
            quantidadeElemento.textContent =
                quantidadeTotal === 1 ? "1 produto" : `${quantidadeTotal} produtos`;
        }

        if (vazio) vazio.classList.toggle("ativo", carrinho.length === 0);
        if (resumo) resumo.classList.toggle("escondido", carrinho.length === 0);

        salvarCarrinho();
    }

    // ALTERAR QUANTIDADE
    function alterarQuantidade(indice, valor) {
        if (!carrinho[indice]) return;

        carrinho[indice].quantidade =
            (Number(carrinho[indice].quantidade) || 1) + valor;

        if (carrinho[indice].quantidade <= 0) {
            carrinho.splice(indice, 1);
        }

        atualizarCarrinho();
    }

    // REMOVER PRODUTO
    function removerProduto(indice) {
        carrinho.splice(indice, 1);
        atualizarCarrinho();
    }

    // INICIALIZAR
    atualizarCarrinho();

});
