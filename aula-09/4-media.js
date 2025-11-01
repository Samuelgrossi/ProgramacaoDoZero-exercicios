window.onload = function (e) {

    var btn1 = document.getElementById("btn1");

    var boxNota1 = document.getElementById("nota1");

    var boxNota2 = document.getElementById("nota2");
        
    btn1.onclick = function (e) {

        var valorNota1 = boxNota1.value;
        var valorNota2 = boxNota2.value;
        media(valorNota1, valorNota2);
    }

    function media() {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var mensagem = this.responseText;
                alert(mensagem);
            }
        });

        xhr.open("GET", "https://localhost:44337/api/aula8/media?valor1=6&valor2=6");

        xhr.send();

    }
}