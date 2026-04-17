let altura = Number(prompt("Me diga qual é sua altura"));
if (isNaN(altura)){
    alert(`O que você digitou não é um número`);
}
else{
    if(altura>=1.40){
        alert(`Você pode entrar no brinquedo`);
    }
    else{
        alert(`Você não pode entrar no brinquedo`);
    }
}