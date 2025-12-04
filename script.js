function irWhats() {
  const numero = "5531992546664"; 

  const mensagem = "Olá, vi o site da Delicatto e gostaria de mais informações, por favor.";

  const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank");
}


/* ===== MODAL DE SAIBA MAIS ===== */

const modal = document.getElementById("modal");
const tituloModal = document.getElementById("tituloModal");
const textoModal = document.getElementById("textoModal");

function abrirModal(titulo, texto) {
  tituloModal.textContent = titulo;
  textoModal.textContent = texto;
  modal.style.display = "flex";
}

function fecharModal() {
  modal.style.display = "none";
}
