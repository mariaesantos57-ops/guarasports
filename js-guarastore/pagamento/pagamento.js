
document.addEventListener("DOMContentLoaded", () => {

    const listaProdutos = document.getElementById("lista-produtos");
    const subtotalElemento = document.getElementById("subtotal");
    const freteElemento = document.getElementById("valor-frete");
    const totalElemento = document.getElementById("total");

    const campoCep = document.getElementById("cep");
    const botaoFrete = document.getElementById("calcular-frete");
    const mensagemCep = document.getElementById("mensagem-cep");

    const endereco = document.getElementById("endereco");
    const enderecoTexto = document.getElementById("endereco-texto");
    const opcoesFrete = document.getElementById("opcoes-frete");

    const infoPix = document.getElementById("info-pix");
    const infoCartao = document.getElementById("info-cartao");

    const botaoFinalizar = document.getElementById("finalizar-pedido");

    let cepCalculado = false;

    // FORMATAR MOEDA
    function formatarMoeda(valor) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // CONVERTER PREÇO
    function converterPreco(valor) {
        if (typeof valor === "number") return valor;

        if (typeof valor === "string") {
            const numero = Number(
                valor.replace("R$", "").replace(/\./g, "").replace(",", ".").trim()
            );

            return Number.isFinite(numero) ? numero : 0;
        }

        return 0;
    }

    // RECUPERAR CARRINHO
    let carrinho = [];

    try {
        const dados = JSON.parse(localStorage.getItem("guaraCarrinho"));
        carrinho = Array.isArray(dados) ? dados : [];
    } catch (erro) {
        carrinho = [];
    }

    // EXIBIR PRODUTOS
    function carregarProdutos() {

        listaProdutos.innerHTML = "";

        if (!carrinho.length) {
            listaProdutos.innerHTML = `
                <p class="lista-vazia">
                    Seu carrinho está vazio.
                    <a href="../home-page/home-page.html">Voltar às compras</a>
                </p>
            `;

            botaoFinalizar.disabled = true;
            botaoFinalizar.style.opacity = "0.5";

            atualizarTotal();
            return;
        }

        carrinho.forEach(produto => {

            const quantidade = Number(produto.quantidade) || 1;
            const preco = converterPreco(produto.preco);

            const item = document.createElement("div");
            item.className = "produto-resumo";

            const imagem = document.createElement("img");
            imagem.src = produto.imagem || "";
            imagem.alt = produto.nome || "Produto Guará";
            imagem.className = "imagem-produto-resumo";

            const detalhes = document.createElement("div");
            detalhes.className = "produto-detalhes";

            const nome = document.createElement("strong");
            nome.textContent = produto.nome || "Produto Guará";

            const informacoes = document.createElement("span");
            informacoes.textContent =
                `Quantidade: ${quantidade}` +
                (produto.tamanho ? ` | Tamanho: ${produto.tamanho}` : "") +
                (produto.cor ? ` | Cor: ${produto.cor}` : "");

            const valor = document.createElement("strong");
            valor.textContent = formatarMoeda(preco * quantidade);

            detalhes.append(nome, informacoes);

            item.append(imagem, detalhes, valor);

            listaProdutos.appendChild(item);
        });

        atualizarTotal();
    }

    // CALCULAR SUBTOTAL
    function calcularSubtotal() {
        return carrinho.reduce((total, produto) => {
            return total +
                converterPreco(produto.preco) *
                (Number(produto.quantidade) || 1);
        }, 0);
    }

    // ATUALIZAR TOTAL
    function atualizarTotal() {

        const subtotal = calcularSubtotal();

        const freteSelecionado = document.querySelector(
            'input[name="frete"]:checked'
        );

        const frete = freteSelecionado && !opcoesFrete.hidden
            ? Number(freteSelecionado.value)
            : 0;

        subtotalElemento.textContent = formatarMoeda(subtotal);

        freteElemento.textContent = opcoesFrete.hidden
            ? "A calcular"
            : formatarMoeda(frete);

        totalElemento.textContent = formatarMoeda(subtotal + frete);
    }

    // MÁSCARA DO CEP
    campoCep.addEventListener("input", () => {

        let valor = campoCep.value.replace(/\D/g, "").slice(0, 8);

        if (valor.length > 5) {
            valor = valor.replace(/^(\d{5})(\d)/, "$1-$2");
        }

        campoCep.value = valor;

        cepCalculado = false;
        endereco.hidden = true;
        opcoesFrete.hidden = true;
        mensagemCep.textContent = "";

        atualizarTotal();
    });

    // CONSULTAR CEP
    botaoFrete.addEventListener("click", async () => {

        const cep = campoCep.value.replace(/\D/g, "");

        mensagemCep.textContent = "";
        endereco.hidden = true;
        opcoesFrete.hidden = true;
        cepCalculado = false;

        atualizarTotal();

        if (cep.length !== 8) {
            mensagemCep.textContent = "Digite um CEP válido com 8 números.";
            return;
        }

        botaoFrete.disabled = true;
        botaoFrete.textContent = "Consultando...";

        try {

            const resposta = await fetch(
                `https://viacep.com.br/ws/${cep}/json/`
            );

            if (!resposta.ok) {
                throw new Error("Erro na consulta.");
            }

            const dados = await resposta.json();

            if (dados.erro) {
                mensagemCep.textContent = "CEP não encontrado. Confira os números.";
                return;
            }

            enderecoTexto.textContent =
                `${dados.logradouro ? dados.logradouro + ", " : ""}` +
                `${dados.bairro ? dados.bairro + " - " : ""}` +
                `${dados.localidade} / ${dados.uf}`;

            endereco.hidden = false;

            const valoresPorRegiao = {
                AC: 24.90, AP: 24.90, AM: 24.90, PA: 24.90,
                RO: 24.90, RR: 24.90, TO: 24.90,
                AL: 19.90, BA: 19.90, CE: 19.90, MA: 19.90,
                PB: 19.90, PE: 19.90, PI: 19.90, RN: 19.90, SE: 19.90,
                DF: 17.90, GO: 17.90, MT: 17.90, MS: 17.90,
                ES: 15.90, MG: 15.90, RJ: 15.90, SP: 15.90,
                PR: 15.90, RS: 15.90, SC: 15.90
            };

            const freteBase = valoresPorRegiao[dados.uf] || 19.90;

            const fretes = opcoesFrete.querySelectorAll(
                'input[name="frete"]'
            );

            fretes[0].value = freteBase.toFixed(2);
            fretes[1].value = (freteBase + 9).toFixed(2);

            fretes[0].parentElement.querySelector(
                "strong:last-child"
            ).textContent = formatarMoeda(freteBase);

            fretes[1].parentElement.querySelector(
                "strong:last-child"
            ).textContent = formatarMoeda(freteBase + 9);

            fretes[0].checked = true;

            opcoesFrete.hidden = false;
            cepCalculado = true;

            mensagemCep.textContent =
                "CEP encontrado! Escolha uma opção de entrega.";

            atualizarTotal();

        } catch (erro) {

            mensagemCep.textContent =
                "Não foi possível consultar o CEP. Verifique sua conexão e tente novamente.";

        } finally {

            botaoFrete.disabled = false;
            botaoFrete.textContent = "Calcular frete";

        }
    });

    // ATUALIZAR TOTAL AO TROCAR FRETE
    document.querySelectorAll('input[name="frete"]').forEach(opcao => {
        opcao.addEventListener("change", atualizarTotal);
    });

    // ALTERNAR PAGAMENTO
    document.querySelectorAll('input[name="pagamento"]').forEach(opcao => {

        opcao.addEventListener("change", () => {

            const formaSelecionada = document.querySelector(
                'input[name="pagamento"]:checked'
            ).value;

            infoPix.hidden = formaSelecionada !== "pix";
            infoCartao.hidden = formaSelecionada !== "cartao";

        });
    });

    // MÁSCARA DO CARTÃO (OPCIONAL)
    const numeroCartao = document.getElementById("numero-cartao");

    numeroCartao.addEventListener("input", () => {

        let valor = numeroCartao.value.replace(/\D/g, "").slice(0, 16);
        valor = valor.replace(/(\d{4})(?=\d)/g, "$1 ");

        numeroCartao.value = valor;
    });

    // MÁSCARA DA VALIDADE (OPCIONAL)
    document.getElementById("validade").addEventListener("input", event => {

        let valor = event.target.value.replace(/\D/g, "").slice(0, 4);

        if (valor.length > 2) {
            valor = valor.replace(/^(\d{2})(\d)/, "$1/$2");
        }

        event.target.value = valor;
    });

    // FINALIZAR PEDIDO DEMONSTRATIVO
    botaoFinalizar.addEventListener("click", () => {

        if (!carrinho.length) {
            alert("Seu carrinho está vazio.");
            return;
        }

        if (!cepCalculado) {
            alert("Informe seu CEP e calcule o frete antes de continuar.");
            campoCep.focus();
            return;
        }

        const formaSelecionada = document.querySelector(
            'input[name="pagamento"]:checked'
        ).value;

        const freteSelecionado = document.querySelector(
            'input[name="frete"]:checked'
        );

        const frete = Number(freteSelecionado.value);
        const subtotal = calcularSubtotal();
        const total = subtotal + frete;

        // GERAR CÓDIGO DA COMPRA
        const codigoCompra = "GUA" + Date.now().toString().slice(-8);

        // REGISTRAR PEDIDO
        const pedido = {
            codigo: codigoCompra,
            data: new Date().toLocaleDateString("pt-BR"),
            produtos: carrinho.map(produto => ({ ...produto })),
            subtotal: subtotal,
            frete: frete,
            total: total,
            pagamento: formaSelecionada,
            endereco: enderecoTexto.textContent,
            status: "Pedido confirmado"
        };

        // SALVAR ÚLTIMO PEDIDO
        localStorage.setItem(
            "guaraUltimoPedido",
            JSON.stringify(pedido)
        );

        // SALVAR HISTÓRICO DE PEDIDOS
        let pedidos = [];

        try {
            pedidos = JSON.parse(localStorage.getItem("guaraPedidos")) || [];
            if (!Array.isArray(pedidos)) pedidos = [];
        } catch (erro) {
            pedidos = [];
        }

        pedidos.push(pedido);

        localStorage.setItem(
            "guaraPedidos",
            JSON.stringify(pedidos)
        );

        alert(
            "PEDIDO CONFIRMADO!\n\n" +
            "Código da compra: " + codigoCompra +
            "\nForma de pagamento: " +
            (formaSelecionada === "pix" ? "Pix demonstrativo" : "Cartão demonstrativo") +
            "\nTotal: " + formatarMoeda(total) +
            "\n\nEsta é uma simulação. Nenhum pagamento foi realizado."
        );

        // LIMPAR CARRINHO E IR PARA RASTREAMENTO
        localStorage.removeItem("guaraCarrinho");

        window.location.href =
            "../rastreamento/rastreamento.html?pedido=" + codigoCompra;

    });

    // INICIALIZAR
    carregarProdutos();

});
