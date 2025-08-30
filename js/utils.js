
export function mostrarMensagem(texto, tipo = "sucesso") {
  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = texto;
  mensagem.className = tipo;
  mensagem.style.display = "block";
  setTimeout(() => mensagem.style.display = "none", 3000);
}

export function criarItemCliente(cliente, onDelete) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = `${cliente.nome} - ${cliente.email}`;

  const btn = document.createElement("button");
  btn.textContent = "Excluir";
  btn.addEventListener("click", () => onDelete(cliente.id));

  li.appendChild(span);
  li.appendChild(btn);
  return li;
}
