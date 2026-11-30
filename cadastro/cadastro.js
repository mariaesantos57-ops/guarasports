
document.addEventListener("DOMContentLoaded", () => {

    const email = document.getElementById("email");
    const nome = document.getElementById("nome");
    const senha = document.getElementById("senha");
    const cpf = document.getElementById("cpf");
    const cep = document.getElementById("cep");
    const formulario = document.querySelector(".cadastro-form");

    // PERMITE APENAS LETRAS NO NOME
    nome.addEventListener("input", () => {
        nome.value = nome.value.replace(/[^A-Za-zÀ-ÿ\s]/g, "");
    });

    // MÁSCARA CPF: 000.000.000-00
    cpf.addEventListener("input", () => {
        let valor = cpf.value.replace(/\D/g, "").slice(0, 11);

        valor = valor
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

        cpf.value = valor;
    });

    // MÁSCARA CEP: 00000-000
    cep.addEventListener("input", () => {
        let valor = cep.value.replace(/\D/g, "").slice(0, 8);

        if (valor.length > 5) {
            valor = valor.replace(/^(\d{5})(\d)/, "$1-$2");
        }

        cep.value = valor;
    });

    // MOSTRAR OU OCULTAR SENHA
    const iconeSenha = document.createElement("i");

    iconeSenha.className = "fa-regular fa-eye";
    iconeSenha.style.cursor = "pointer";
    iconeSenha.title = "Mostrar senha";

    senha.parentElement.appendChild(iconeSenha);

    iconeSenha.addEventListener("click", () => {
        const senhaVisivel = senha.type === "text";

        senha.type = senhaVisivel ? "password" : "text";

        iconeSenha.className = senhaVisivel
            ? "fa-regular fa-eye"
            : "fa-regular fa-eye-slash";

        iconeSenha.title = senhaVisivel
            ? "Mostrar senha"
            : "Ocultar senha";
    });

    // VALIDAÇÃO DO FORMULÁRIO
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        validarCadastro();
    });

    // VALIDAÇÃO DOS DADOS
    function validarCadastro() {

        const nomeValor = nome.value.trim();
        const emailValor = email.value.trim();
        const senhaValor = senha.value;
        const cpfValor = cpf.value.replace(/\D/g, "");
        const cepValor = cep.value.replace(/\D/g, "");

        if (nomeValor.length < 3) {
            alert("Digite seu nome completo corretamente.");
            nome.focus();
            return;
        }

        if (!nomeValor.includes(" ")) {
            alert("Digite seu nome e sobrenome.");
            nome.focus();
            return;
        }

        if (!email.validity.valid || emailValor === "") {
            alert("Digite um e-mail válido.");
            email.focus();
            return;
        }

        if (senhaValor.length < 8) {
            alert("A senha precisa ter pelo menos 8 caracteres.");
            senha.focus();
            return;
        }

        if (!/[A-Z]/.test(senhaValor)) {
            alert("A senha precisa ter pelo menos uma letra maiúscula.");
            senha.focus();
            return;
        }

        if (!/[a-z]/.test(senhaValor)) {
            alert("A senha precisa ter pelo menos uma letra minúscula.");
            senha.focus();
            return;
        }

        if (!/[0-9]/.test(senhaValor)) {
            alert("A senha precisa ter pelo menos um número.");
            senha.focus();
            return;
        }

        if (cpfValor.length !== 11 || !validarCPF(cpfValor)) {
            alert("Digite um CPF válido.");
            cpf.focus();
            return;
        }

        if (cepValor.length !== 8) {
            alert("Digite um CEP válido com 8 números.");
            cep.focus();
            return;
        }

        alert("Cadastro validado com sucesso!");

        // Redireciona para o login
        window.location.href = "../login/login.html";
    }

    // VALIDAÇÃO DOS DÍGITOS DO CPF
    function validarCPF(valor) {

        if (/^(\d)\1{10}$/.test(valor)) {
            return false;
        }

        let soma = 0;

        for (let i = 0; i < 9; i++) {
            soma += Number(valor[i]) * (10 - i);
        }

        let resto = (soma * 10) % 11;

        if (resto === 10) resto = 0;

        if (resto !== Number(valor[9])) {
            return false;
        }

        soma = 0;

        for (let i = 0; i < 10; i++) {
            soma += Number(valor[i]) * (11 - i);
        }

        resto = (soma * 10) % 11;

        if (resto === 10) resto = 0;

        return resto === Number(valor[10]);
    }

});
