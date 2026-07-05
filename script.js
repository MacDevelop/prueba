function realizarSuma(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let suma = num1 + num2;
    document.getElementById("resultadoSuma").innerText = "Resultado: " + suma;
}

function realizarResta(){
    let num3 = parseFloat(document.getElementById("num3").value);
    let num4 = parseFloat(document.getElementById("num4").value);
    let resta = num3 - num4;
    document.getElementById("resultadoResta").innerText = "Resultado: " + resta;
}

function realizarMultiplicacion(){
    let num5 = parseFloat(document.getElementById("num5").value);
    let num6 = parseFloat(document.getElementById("num6").value);
    let multiplicacion = num5 * num6;
    document.getElementById("resultadoMultiplicacion").innerText = "Resultado: " + multiplicacion;
}