const produtos = [
  { id: 1, nome: "Kit de Batons Matte", preco: 49.99 },
  { id: 2, nome: "Base Líquida HD Una", preco: 49.99 },
  { id: 3, nome: "Blush Rare Beauty", preco: 49.99 }
];

const whatsapp = "5593988154557";

let carrinho = [];

function formatar(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function adicionarAoCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  const item = carrinho.find(p => p.id === id);

  if (item) {
    item.quantidade++;
  } else {
    carrinho.push({
      ...produto,
      quantidade: 1
    });
  }

  atualizarCarrinho();
  abrirCarrinho();
}

function alterarQuantidade(id, variacao) {
  const item = carrinho.find(p => p.id === id);

  if (!item) return;

  item.quantidade += variacao;

  if (item.quantidade <= 0) {
    carrinho = carrinho.filter(p => p.id !== id);
  }

  atualizarCarrinho();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter(p => p.id !== id);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const contador = document.getElementById("contador");
  const totalElemento = document.getElementById("total-carrinho");

  const totalItens = carrinho.reduce(
    (soma, item) => soma + item.quantidade, 0
  );

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade, 0
  );

  contador.textContent = totalItens;
  totalElemento.textContent = formatar(total);

  lista.innerHTML = "";

  if (carrinho.length === 0) {
    lista.innerHTML = "<p>Sua sacola está vazia.</p>";
    return;
  }

  carrinho.forEach(item => {
    const elemento = document.createElement("div");
    elemento.className = "cart-item";

    elemento.innerHTML = `
      <p><strong>${item.nome}</strong></p>
      <p>${formatar(item.preco)} cada</p>
      <div class="cart-controls">
        <button onclick="alterarQuantidade(${item.id}, -1)">−</button>
        <span>${item.quantidade}</span>
        <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
        <button class="remove"
          onclick="removerDoCarrinho(${item.id})">
          Remover
        </button>
      </div>
    `;

    lista.appendChild(elemento);
  });
}

function abrirCarrinho() {
  document.getElementById("cart").classList.add("open");
}

function fecharCarrinho() {
  document.getElementById("cart").classList.remove("open");
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Sua sacola está vazia!");
    return;
  }

  let mensagem = "Olá! Vim pelo site Bella Beauty e gostaria de fazer meu pedido:\n\n";

  let total = 0;

  carrinho.forEach(item => {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;

    mensagem +=
      `${item.nome}\n` +
      `Quantidade: ${item.quantidade}\n` +
      `Subtotal: ${formatar(subtotal)}\n\n`;
  });

  mensagem += `TOTAL: ${formatar(total)}`;
  mensagem += "\n\nAguardo confirmação do pedido!";

  const link =
    "https://wa.me/" + whatsapp +
    "?text=" + encodeURIComponent(mensagem);

  window.open(link, "_blank");
}

atualizarCarrinho();
