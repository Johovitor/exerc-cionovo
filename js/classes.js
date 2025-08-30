export class Cliente {
  constructor(nome, email, id = null) {
    this.nome = nome;
    this.email = email;
    this.id = id;
  }
}

export class ClienteService {
  constructor(apiBase) {
    this.apiBase = apiBase;
  }

  async listar() {
    const res = await fetch(this.apiBase);
    if (!res.ok) throw new Error("Erro ao listar clientes");
    const data = await res.json();
    return data.map(c => new Cliente(c.nome, c.email, c._id));
  }

  async criar(cliente) {
    const res = await fetch(this.apiBase, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cliente)
    });
    if (!res.ok) throw new Error("Erro ao cadastrar cliente");
    return await res.json();
  }

  async excluir(id) {
    const res = await fetch(`${this.apiBase}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error("Erro ao excluir cliente");
  }
}
