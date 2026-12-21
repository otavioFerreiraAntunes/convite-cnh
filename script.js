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

const botaoPix = document.querySelector("#btn-abrir-pix");
const modalPix = document.querySelector("#pix-modal");
const botaoCopiarPix = document.querySelector("#btn-copiar-pix");
const mensagemPix = document.querySelector("#pix-mensagem");

function abrirPix() {
  if (!modalPix) return;
  modalPix.hidden = false;
  document.body.style.overflow = "hidden";
  modalPix.querySelector(".pix-fechar")?.focus();
}

function fecharPix() {
  if (!modalPix) return;
  modalPix.hidden = true;
  document.body.style.overflow = "";
  botaoPix?.focus();
}

botaoPix?.addEventListener("click", abrirPix);

document.querySelectorAll("[data-fechar-pix]").forEach((elemento) => {
  elemento.addEventListener("click", fecharPix);
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && modalPix && !modalPix.hidden) fecharPix();
});

if (botaoCopiarPix) {
  const chavePix = botaoCopiarPix.dataset.pix.trim();
  if (chavePix) botaoCopiarPix.hidden = false;

  botaoCopiarPix.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(chavePix);
      mensagemPix.textContent = "Chave PIX copiada!";
    } catch {
      mensagemPix.textContent = `Chave PIX: ${chavePix}`;
    }
  });
}
