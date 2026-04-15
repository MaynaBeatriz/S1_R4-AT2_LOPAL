let valor, result, desconto, cashback;

valor = Number(prompt("Digite o valor de sua compra"));
if (isNaN(valor)) {
    alert("Você não inseriu um número");
} else if (valor >= 150) {
    desconto = valor * 0.02;
    result = valor - desconto;
    alert(`o valor de sua compra será de ${result} com ${desconto} de desconto`);

} else {
    cashback = valor * 0.02;
    alert(`O valor da sua compra será ${valor} e terá ${cashback} de cashback`);
}

