document.addEventListener("DOMContentLoaded", () => {

const precos = {
    "Calabresa": 35,
    "Frango com Catupiry": 40,
    "Portuguesa": 42
};

const taxas = {
    "cajazeiras": 7,
    "aguas_claras": 10,
    "centro": 15
};

// LIMITE 3 SABORES
document.querySelectorAll(".sabor").forEach(cb => {
    cb.addEventListener("change", () => {
        let selecionados = document.querySelectorAll(".sabor:checked");
        if (selecionados.length > 3) {
            cb.checked = false;
            alert("Máximo 3 sabores!");
        }
        calcular();
    });
});

function calcular() {
    let total = 0;

    document.querySelectorAll(".sabor:checked").forEach(item => {
        total += precos[item.value] || 0;
    });

    let qtdBolo = document.getElementById("qtdBolo").value || 0;
    let qtdKit = document.getElementById("qtdKit").value || 0;
    let qtdUnitario = document.getElementById("qtdUnitario").value || 0;
    let qtdPastel = document.getElementById("qtdPastel").value || 0;

    total += qtdBolo * 10;
    total += qtdKit * 25;
    total += qtdUnitario * 5;
    total += qtdPastel * 12;

    let bairro = document.getElementById("bairro").value;
    let entrega = taxas[bairro] || 0;

    document.getElementById("entrega").innerText = entrega;
    document.getElementById("total").innerText = (total + entrega).toFixed(2);

    return { total, entrega };
}

// atualização automática
document.querySelectorAll("input, select").forEach(el => {
    el.addEventListener("input", calcular);
});

// WHATSAPP
document.getElementById("pedidoForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let endereco = document.getElementById("endereco").value;
    let bairro = document.getElementById("bairro").value;

    let sabores = [];
    document.querySelectorAll(".sabor:checked").forEach(s => sabores.push(s.value));

    let msg = `🍕 PEDIDO G&F

Nome: ${nome}
Endereço: ${endereco}
Bairro: ${bairro}

Sabores: ${sabores.join(", ")}

Total gerado no sistema.`;

    window.open("https://wa.me/5571993656073?text=" + encodeURIComponent(msg));
});

});