
document.getElementById("calcular").addEventListener("click", function () {

    var anoNascimento = parseInt(document.getElementById("ano").value);

    var anoAtual = new Date().getFullYear();

    var idade = anoAtual - anoNascimento;

    if (!isNaN(idade) && idade >= 0) {

        document.getElementById("resultado").textContent =
            "Sua idade é: " + idade + " anos.";

    } else {

        document.getElementById("resultado").textContent =
            "Por favor, insira um ano de nascimento válido.";

    }

});
