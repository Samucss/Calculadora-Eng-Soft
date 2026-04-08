function calcularSoma() {
    let valor1 = document.getElementById("n1").value;
    let valor2 = document.getElementById("n2").value;
    let resultadoElemento = document.getElementById("r");
 
    if (valor1 == "" || valor2 == "") {
        resultadoElemento.innerHTML = "Preencha os dois campos.";
        return;
    }
 
    valor1 = Number(valor1);
    valor2 = Number(valor2);
 
    if (isNaN(valor1) || isNaN(valor2)) {
        resultadoElemento.innerHTML = "Digite apenas números.";
        return;
    }
 
    let soma = valor1 + valor2;
    resultadoElemento.innerHTML = "Resultado: " + soma;
}
