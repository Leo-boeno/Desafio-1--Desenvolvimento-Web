// Inicializa vagas se não existir no localStorage
if (!localStorage.getItem("vagas")) {
  const vagas = Array.from({ length: 20 }, (_, i) => ({
    numero: i + 1,
    ocupado: false,
    placa: "",
    proprietario: ""
  }));
  localStorage.setItem("vagas", JSON.stringify(vagas));
}

// --- Cadastro ---
const form = document.getElementById("cadastroForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const placa = document.getElementById("placa").value.trim();
    const proprietario = document.getElementById("proprietario").value.trim();
    const apartamento = document.getElementById("apartamento").value.trim();
    const bloco = document.getElementById("bloco").value.trim();
    const modelo = document.getElementById("modelo").value.trim();
    const cor = document.getElementById("cor").value.trim();
    const vagaNum = parseInt(document.getElementById("vaga").value);

    let vagas = JSON.parse(localStorage.getItem("vagas"));

    // Verifica se a vaga existe
    const vaga = vagas.find(v => v.numero === vagaNum);
    if (!vaga) {
      alert("❌ Vaga inexistente!");
      return;
    }

    // Verifica se está ocupada
    if (vaga.ocupado) {
      alert("❌ Essa vaga já está ocupada!");
      return;
    }

    // Atualiza a vaga
    vaga.ocupado = true;
    vaga.placa = placa;
    vaga.proprietario = proprietario;

    localStorage.setItem("vagas", JSON.stringify(vagas));

    console.log({
      placa,
      proprietario,
      apartamento,
      bloco,
      modelo,
      cor,
      vaga: vagaNum
    });

    alert("✅ Cadastro realizado com sucesso!");
    form.reset();
  });
}

// --- Listagem ---
const tabela = document.querySelector("#tabelaVagas tbody");
if (tabela) {
  let vagas = JSON.parse(localStorage.getItem("vagas"));
  vagas.forEach(v => {
    let row = tabela.insertRow();
    row.insertCell(0).textContent = v.numero;
    row.insertCell(1).innerHTML = v.ocupado
      ? "<span class='status-ocupado'>Ocupada</span>"
      : "<span class='status-disponivel'>Disponível</span>";
    row.insertCell(2).textContent = v.placa || "-";
    row.insertCell(3).textContent = v.proprietario || "-";
  });
}
