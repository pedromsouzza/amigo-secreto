// Array para armazenar os amigos
let amigos = [];

// Função para adicionar amigo
function adicionarAmigo() {
  // Captura do input
  const input = document.getElementById("amigo");
  const nome = input.value.trim();

  // Validação
  if (nome === "") {
    alert("Por favor, insira um nome.");
    return;
  }

  // Adiciona ao array
  amigos.push(nome);

  // Atualiza lista na tela
  atualizarLista();

  // Limpa campo
  input.value = "";
}

// Função para atualizar a lista exibida no <ul>
function atualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // limpa antes de redesenhar

  amigos.forEach((amigo) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

// Percorrer o array e criar os <li>
  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }

function sortearAmigo() {
  const resultado = document.getElementById("resultado");

  // Validação: verificar se há amigos na lista
  if (amigos.length === 0) {
    alert("Nenhum amigo disponível para sortear!");
    return;
  }

  // Gerar índice aleatório
  const indiceSorteado = Math.floor(Math.random() * amigos.length);

  // Obter o nome sorteado
  const amigoSorteado = amigos[indiceSorteado];

  // Mostrar resultado no HTML
  resultado.innerHTML = `<li>Amigo sorteado: <strong>${amigoSorteado}</strong></li>`;
}