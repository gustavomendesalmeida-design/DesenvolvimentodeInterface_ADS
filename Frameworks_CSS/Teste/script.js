const form = document.getElementById("formMedia");
const campoNota1 = document.getElementById("nota1");
const campoNota2 = document.getElementById("nota2");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto, tipo) {
  mensagem.innerHTML = `<div class="alert alert-${tipo} mb-0">${texto}</div>`;
}

function notaValida(valor) {
  return valor !== "" && !isNaN(valor) && Number(valor) >= 0 && Number(valor) <= 10;
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const valor1 = campoNota1.value.trim();
  const valor2 = campoNota2.value.trim();

  if (valor1 === "" || valor2 === "") {
    mostrarMensagem("Preencha os dois campos.", "danger");
    return;
  }

  if (!notaValida(valor1) || !notaValida(valor2)) {
    mostrarMensagem("As notas devem estar entre 0 e 10.", "danger");
    return;
  }

  const media = (Number(valor1) + Number(valor2)) / 2;
  let situacao;
  let tipo;

  if (media >= 7) {
    situacao = "Aprovado";
    tipo = "success";
  } else if (media >= 5) {
    situacao = "Recuperação";
    tipo = "warning";
  } else {
    situacao = "Reprovado";
    tipo = "danger";
  }

  mostrarMensagem(`Média: <strong>${media.toFixed(1)}</strong> — ${situacao}`, tipo);
});
