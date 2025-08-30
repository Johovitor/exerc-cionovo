import { Cliente, ClienteService } from "./classes.js";
import { mostrarMensagem, criarItemCliente } from "./utils.js";

const API_BASE = "https://crudcrud.com/api/497806e8c8694a6dbf17467a8c86b402/clientes";
const clienteService = new ClienteService(API_BASE);

const form = document.getElementById("cliente-form");
const lista = document.getElementById("lista-clientes");

async function carregarClientes() {
  lista.innerHTML = "<li>Carregando...</li>";
  try {
    const clientes = await clienteService.listar();
    lista.innerHTML = "";

    if (clientes.length === 0) {
      lista.innerHTML = "<li>Nenhum cliente cadastrado</li>";
      return;
    }

    clientes.forEach(cliente => {
      const li = criarItemCliente(cliente, excluirCliente);
      lista.appendChild(li);
    });
  } catch (err) {
    mostrarMensagem(err.message, "erro");
    lista.innerHTML = "<li>Erro ao carregar clientes</li>";
  }
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!nome || !email) {
    mostrarMensagem("Preencha todos os campos!", "erro");
    return;
  }

  try {
    const cliente = new Cliente(nome, email);
    await clienteService.criar(cliente);
    mostrarMensagem("Cliente cadastrado com sucesso!", "sucesso");
    form.reset();
    carregarClientes();
  } catch (err) {
    mostrarMensagem(err.message, "erro");
  }
});

async function excluirCliente(id) {
  try {
    await clienteService.excluir(id);
    mostrarMensagem("Cliente excluído com sucesso!", "sucesso");
    carregarClientes();
  } catch (err) {
    mostrarMensagem(err.message, "erro");
  }
}

carregarClientes();

