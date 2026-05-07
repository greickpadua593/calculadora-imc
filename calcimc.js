let peso=document.getElementById("peso");
let altura=document.getElementById("altura");
let resultado=document.getElementById("resultado");
let botao=document.getElementById("botao");
let classificacao="";



botao.onclick=() => {
    imc=Number(peso.value)/ Number(altura.value*altura.value)

if (imc<18.5){
    classificacao="baixopeso"
}else if((imc >18.5) && (imc <=24.9)){
    classificacao="Peso Normal"
}
else if((imc >25) && (imc <=29.9)){
    classificacao="sobrepeso"
}
else if((imc >30) && (imc <=34.9)){
    classificacao="obesidade I"
}
else if((imc >35) && (imc <=39.9)){
    classificacao="Obesidade II"
}else{
    classificacao="Obesidade III"
}
resultado.innerText=`Seu Imc é ${imc} \n Classificação: ${classificacao}`
}