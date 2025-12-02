function ApertaCalcular() {
    // Adicionando os valores nas variáveis 
    dia1 = parseInt(document.getElementById("dia1").value);
    mes1 = parseInt(document.getElementById("mes1").value);
    ano1 = parseInt(document.getElementById("ano1").value);
    dia2 = parseInt(document.getElementById("dia2").value);
    mes2 = parseInt(document.getElementById("mes2").value);
    ano2 = parseInt(document.getElementById("ano2").value);

    // Verificando se não existe algum erro
    if ((dia1 <= 0 || dia1 > 31) || (mes1 <= 0 || mes1 > 12) || ((dia1 >= 29 && mes1 == 2) && ((ano1 % 4 != 0) || (ano1 % 100 == 0 && ano1 % 400 != 0))) ||
        (dia2 <= 0 || dia2 > 31) || (mes2 <= 0 || mes2 > 12) || ((dia2 >= 29 && mes2 == 2) && ((ano2 % 4 != 0) || (ano2 % 100 == 0 && ano2 % 400 != 0)))) {
        alert("Algo está errado!");
        return;
    }

    const data1 = new Date(ano1, mes1 - 1, dia1);
    const data2 = new Date(ano2, mes2 - 1, dia2);
    if (data1 > data2) {
        [data1, data2] = [data2, data1];
    }

    const diffTime = Math.abs(data2 - data1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const diffYears = data2.getFullYear() - data1.getFullYear();
    const diffMonths = (data2.getMonth() + 1) + (diffYears * 12) - (data1.getMonth() + 1);
    const diffWeeks = Math.floor(diffDays / 7);
    const diffHours = diffDays * 24;

    document.getElementById("PI").style.display = "none";
    document.getElementById("RS").style.display = "flex";

    document.getElementById("dataum").value = `${dia1} / ${mes1} / ${ano1}`;
    document.getElementById("datadois").value = `${dia2} / ${mes2} / ${ano2}`;
    document.getElementById("resultadoAnos").value = diffYears;
    document.getElementById("resultadoMeses").value = diffMonths;
    document.getElementById("resultadoDias").value = diffDays;
    document.getElementById("resultadoSemanas").value = diffWeeks;
    document.getElementById("resultadoHoras").value = diffHours;
}

function fechaResultado() {
    document.getElementById("RS").style.display = "none";
    document.getElementById("PI").style.display = "flex";

    dia1 = 0;
    mes1 = 0;
    ano1 = 0;
    dia2 = 0;
    mes2 = 0;
    ano2 = 0;
    anob = 0;
    resultado = 0;
    dias = 0;
    dmaior = 0;
    dmenor = 0;
    mmaior = 0;
    mmenor = 0;
    anoma = 0;
    anome = 0;
}
