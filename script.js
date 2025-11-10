function CalcularMedia (){
    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);
    const nota3 = parseFloat(document.getElementById("nota3").value);

    let resultado = document.getElementById("resultado");

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
      resultado.textContent = "Por favor, preencha todos os campos.";
      resultado.style.color = "red";
      return;
    }


    const media = (nota1 + nota2 + nota3)/3;
    resultado.style.color = "red";


    if(media >= 6){
        resultado.textContent = `Parabéns, você foi aprovado com média ${media.toFixed(2)}`
    }
    else{
        resultado.textContent = `Infelizmente você foi reprovado! \nSua média foi ${media.toFixed(2)}`
    }



}