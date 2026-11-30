
const pedidos = {
    "GUA123456": {
        produto: "Camiseta Dry Fit",
        valor: "R$ 119,90",
        previsao: "05 de dezembro de 2026",
        status: "Em trânsito",
        etapaAtual: 2,
        datas: [
            "30/11/2026 • 09:30",
            "30/11/2026 • 14:20",
            "01/12/2026 • 08:15"
        ]
    },

    "GUA654321": {
        produto: "Garrafa Unisex",
        valor: "R$ 139,90",
        previsao: "03 de dezembro de 2026",
        status: "Em preparação",
        etapaAtual: 1,
        datas: [
            "30/11/2026 • 10:15",
            "30/11/2026 • 15:40"
        ]
    },

    "GUA789123": {
        produto: "Luva Muay Thay",
        valor: "R$ 199,90",
        previsao: "02 de dezembro de 2026",
        status: "Entregue",
        etapaAtual: 4,
        datas: [
            "25/11/2026 • 09:00",
            "25/11/2026 • 13:30",
            "27/11/2026 • 08:15",
            "28/11/2026 • 07:40",
            "28/11/2026 • 14:20"
        ]
    }
};

const etapas = [
    {
        titulo: "Pedido confirmado",
        descricao: "Seu pedido foi recebido pela Guará."
    },
    {
        titulo: "Pedido em preparação",
        descricao: "Estamos preparando seus produtos."
    },
    {
        titulo: "Pedido em trânsito",
        descricao: "Sua encomenda está a caminho do destino."
    },
    {
        titulo: "Saiu para entrega",
        descricao: "O pedido está próximo de chegar até você."
    },
    {
        titulo: "Pedido entregue",
        descricao: "Sua compra foi entregue com sucesso!"
    }
];

const botao = document.getElementById("botaoRastrear");
const campo = document.getElementById("codigoPedido");
const resultado = document.getElementById("resultado");

function rastrearPedido() {
    const codigo = campo.value.trim().toUpperCase();

    if (!codigo) {
        alert("Digite o código do seu pedido.");
        campo.focus();
        return;
    }

    const pedido = pedidos[codigo];

    if (!pedido) {
        alert("Pedido não encontrado. Confira o código e tente novamente.");
        resultado.classList.add("escondido");
        return;
    }

    document.getElementById("numeroPedido").textContent = codigo;
    document.getElementById("nomeProduto").textContent = pedido.produto;
    document.getElementById("valorProduto").textContent = pedido.valor;
    document.getElementById("previsaoEntrega").textContent = pedido.previsao;
    document.getElementById("statusGeral").textContent = pedido.status;

    const timeline = document.getElementById("timeline");
    timeline.innerHTML = "";

    etapas.forEach((etapa, index) => {
        const concluida = index < pedido.etapaAtual;
        const atual = index === pedido.etapaAtual;

        const classe = concluida
            ? "concluida"
            : atual
                ? "atual"
                : "";

        const icone = concluida
            ? '<i class="fa-solid fa-check"></i>'
            : atual
                ? '<i class="fa-solid fa-truck"></i>'
                : '<i class="fa-regular fa-circle"></i>';

        const data = pedido.datas[index] || "Aguardando atualização";

        timeline.innerHTML += `
            <div class="etapa ${classe}">
                <div class="marcador">
                    ${icone}
                </div>

                <div class="etapa-texto">
                    <h4>${etapa.titulo}</h4>
                    <p>${etapa.descricao}</p>
                    <span>${data}</span>
                </div>
            </div>
        `;
    });

    resultado.classList.remove("escondido");
    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

botao.addEventListener("click", rastrearPedido);

campo.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        rastrearPedido();
    }
});
