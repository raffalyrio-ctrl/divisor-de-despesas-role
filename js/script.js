function calcularDivisao() {

    // Captura os valores digitados
    const valorConta = parseFloat(document.getElementById("valorConta").value);
    const numeroPessoas = parseInt(document.getElementById("numeroPessoas").value);
    const gorjeta = parseFloat(document.getElementById("gorjeta").value);

    // Validação básica
    if (
        isNaN(valorConta) ||
        isNaN(numeroPessoas) ||
        isNaN(gorjeta) ||
        valorConta <= 0 ||
        numeroPessoas <= 0
    ) {

        document.getElementById("resultadoTotal").textContent =
            "Preencha todos os campos corretamente.";

        document.getElementById("resultadoPessoa").textContent = "";

        return;
    }

    // Calcula a gorjeta
    const valorGorjeta = valorConta * (gorjeta / 100);

    // Soma conta + gorjeta
    const totalComGorjeta = valorConta + valorGorjeta;

    // Divide entre as pessoas
    const valorPorPessoa = totalComGorjeta / numeroPessoas;

    // Exibe resultados
    document.getElementById("resultadoTotal").textContent =
        "Valor Total com Gorjeta: R$ " +
        totalComGorjeta.toFixed(2);

    document.getElementById("resultadoPessoa").textContent =
        "Cada Pessoa Deve Pagar: R$ " +
        valorPorPessoa.toFixed(2);
}