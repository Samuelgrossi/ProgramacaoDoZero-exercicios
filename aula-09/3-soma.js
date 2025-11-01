window.onload = function (e) {
    var btn1 = document.getElementById("btn1");

    var caixaNumero1 = document.getElementById("caixaNumero1");
    var caixaNumero2 = document.getElementById("caixaNumero2");


    btn1.onclick = function (e) {

        var valor1 = caixaNumero1.value;
        var valor2 = caixaNumero2.value;

        somar(valor1, valor2);
    }

    function somar() {
        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                var mensagem = this.responseText;
                alert(mensagem);
            }
        });

        xhr.open("GET", "https://localhost:44337/api/aula8/somar?valor1=&valor2=");

        xhr.send();
    }
}