const formulario = document.querySelector("#form-confirmar");
const campoNome = document.querySelector("#nome-confirmacao");
const mensagemErro = document.querySelector("#erro-confirmacao");

if (formulario && campoNome && mensagemErro) {
  campoNome.addEventListener("input", () => {
    campoNome.classList.remove("invalido");
    mensagemErro.textContent = "";
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = campoNome.value.trim();

    if (!nome) {
      campoNome.classList.add("invalido");
      mensagemErro.textContent = "Digite seu nome para confirmar a presença.";
      campoNome.focus();
      return;
    }

    const telefone = formulario.dataset.whatsapp;
    const mensagem = `Presença confirmada. Nome: ${nome}`;
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
}
