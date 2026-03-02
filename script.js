async function buscarCEP() {
    const cep = document.getElementById("cepInput").value.trim();

    if (cep.length !== 8 || isNaN(cep)) {
        alert("Digite um CEP válido com 8 números!");
        return;
    }

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {
            alert("CEP não encontrado!");
            return;
        }

        document.getElementById("resultado").innerHTML = `
            <p><strong>CEP:</strong> ${dados.cep}</p>
            <p><strong>Logradouro:</strong> ${dados.logradouro}</p>
            <p><strong>Bairro:</strong> ${dados.bairro}</p>
            <p><strong>Cidade:</strong> ${dados.localidade}</p>
            <p><strong>Estado:</strong> ${dados.uf}</p>
        `;

    } catch (erro) {
        alert("Erro ao buscar o CEP!");
    }
}

function limparCampo() {
    document.getElementById("cepInput").value = "";
    document.getElementById("resultado").innerHTML = "";
}