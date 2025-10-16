// Loja de Impressos - Frontend simples (SPA)
// Produtos de exemplo:
const produtos = [
  {
    id: "p1",
    nome: "Planner Floral A4",
    preco: 39.90,
    descricao: "Planner A4 com design floral. PDF para download ou impressão sob demanda.",
    imagem: "https://images.unsplash.com/photo-1526318472351-c75fcf0704f3?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  },
  {
    id: "p2",
    nome: "Poster Minimalista — Lua",
    preco: 24.90,
    descricao: "Poster A3 minimalista — pronto pra imprimir.",
    imagem: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  },
  {
    id: "p3",
    nome: "Kit Cartões Set 6",
    preco: 19.90,
    descricao: "Seis modelos de cartões imprimíveis — ideal para presentes.",
    imagem: "https://images.unsplash.com/photo-1532634726-8b9fb99825f8?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  },
  {
    id: "p4",
    nome: "Agenda Mensal 2026",
    preco: 29.90,
    descricao: "Agenda mensal com estilo clean e elementos fofos.",
    imagem: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  }
];

let carrinho = JSON.parse(localStorage.getItem('carrinho_v1') || '[]');

function salvarCarrinho(){
  localStorage.setItem('carrinho_v1', JSON.stringify(carrinho));
  atualizarContador();
}

function atualizarContador(){
  document.getElementById('cart-count').innerText = carrinho.reduce((s,i)=>s+i.quantidade,0);
}

function renderProdutos(){
  const grid = document.getElementById('produtos');
  grid.innerHTML = "";
  produtos.forEach(p=>{
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <img src="${p.imagem}" alt="${p.nome}">
      <h3>${p.nome}</h3>
      <p class="small">${p.descricao}</p>
      <p class="price">R$ ${p.preco.toFixed(2)}</p>
      <button data-id="${p.id}">Adicionar ao carrinho</button>
    `;
    grid.appendChild(el);
  });

  document.querySelectorAll('.card button').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = e.currentTarget.dataset.id;
      adicionarAoCarrinho(id);
    });
  });
}

function adicionarAoCarrinho(id){
  const produto = produtos.find(p=>p.id===id);
  const existente = carrinho.find(i=>i.id===id);
  if(existente){
    existente.quantidade += 1;
  } else {
    carrinho.push({ id: produto.id, nome: produto.nome, preco: produto.preco, quantidade: 1 });
  }
  salvarCarrinho();
  alert(`${produto.nome} adicionado ao carrinho!`);
}

function abrirCheckout(){
  document.getElementById('checkout').classList.remove('hidden');
  renderCarrinho();
}

function fecharCheckout(){
  document.getElementById('checkout').classList.add('hidden');
}

function renderCarrinho(){
  const wrapper = document.getElementById('cart-items');
  wrapper.innerHTML = "";
  if(carrinho.length===0){
    wrapper.innerHTML = "<p>Seu carrinho está vazio.</p>";
    document.getElementById('cart-total').innerText = "";
    return;
  }
  carrinho.forEach(item=>{
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <strong>${item.nome}</strong>
      <p class="small">Qtd: ${item.quantidade} — R$ ${(item.preco*item.quantidade).toFixed(2)}</p>
      <div style="margin-top:6px">
        <button data-action="minus" data-id="${item.id}">-</button>
        <button data-action="plus" data-id="${item.id}">+</button>
        <button data-action="remove" data-id="${item.id}">Remover</button>
      </div>
    `;
    wrapper.appendChild(div);
  });

  wrapper.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = e.currentTarget.dataset.id;
      const action = e.currentTarget.dataset.action;
      const item = carrinho.find(i=>i.id===id);
      if(action==='plus'){ item.quantidade += 1; }
      if(action==='minus'){ item.quantidade -= 1; if(item.quantidade<=0) carrinho = carrinho.filter(x=>x.id!==id); }
      if(action==='remove') carrinho = carrinho.filter(x=>x.id!==id);
      salvarCarrinho();
      renderCarrinho();
    });
  });

  const total = carrinho.reduce((s,i)=>s + i.preco*i.quantidade, 0);
  document.getElementById('cart-total').innerText = `Total: R$ ${total.toFixed(2)}`;
}

function simularCompra(){
  const total = carrinho.reduce((s,i)=>s + i.preco*i.quantidade, 0);
  if(total===0){ alert('Carrinho vazio.'); return; }
  // Simulação: limpar carrinho e mostrar mensagem
  carrinho = [];
  salvarCarrinho();
  fecharCheckout();
  const success = document.getElementById('sucesso');
  document.getElementById('success-msg').innerText = `Compra simulada — total R$ ${total.toFixed(2)}. Use o backend para processar pagamentos reais.`;
  success.classList.remove('hidden');
}

function pagarComMercadoPago(){
  // Estratégia recomendada: chamar seu backend que cria uma "preference" e retorna a URL de checkout.
  // Exemplo (assumindo backend em /create_preference):
  fetch('/create_preference', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({cart: carrinho})
  }).then(r=>r.json()).then(data=>{
    if(data && data.init_point){
      // redireciona para o checkout do Mercado Pago
      window.location.href = data.init_point;
    } else {
      alert('Erro ao criar preferência de pagamento.');
    }
  }).catch(err=>{
    console.error(err);
    alert('Erro na integração com o backend. Veja o console.');
  });
}

document.getElementById('cart-btn').addEventListener('click', abrirCheckout);
document.getElementById('close-checkout').addEventListener('click', fecharCheckout);
document.getElementById('close-success').addEventListener('click', ()=>document.getElementById('sucesso').classList.add('hidden'));
document.getElementById('buy-simulate').addEventListener('click', simularCompra);
document.getElementById('buy-mercadopago').addEventListener('click', pagarComMercadoPago);

renderProdutos();
atualizarContador();
