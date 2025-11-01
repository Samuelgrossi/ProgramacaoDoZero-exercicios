window.onload = function (e) {

    var btnSenha = document.getElementById("btnSenha");

    var txtEmail = document.getElementById("txtEmail");

    txtEmail.focus();

    btnSenha.onclick = function (e) {

        e.preventDefault();

        var email = txtEmail.value;

        if (email == "") {
            exibirMensagemErro("Informe o seu Email.");
        } else {
            cadastro(email);
        }
    };

    function exibirMensagemErro(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 3000);
    }

    function cadastro(email) {

        alert("Seu cadastro foi realizado!");
    }
};


