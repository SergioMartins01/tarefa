const API_USERS = "http://localhost:8000/api/users";
const API_PRODUCTS = "http://localhost:3001/api/products";
const API_ORDERS = "http://localhost:8001/api/orders";

// 🔁 Troca de abas
function showTab(tab) {
    document.querySelectorAll(".tab").forEach(t => t.classList.add("hidden"));
    document.getElementById(tab).classList.remove("hidden");
}

// ===================== USERS =====================

async function createUser() {
    const nome = document.getElementById("userNome").value;
    const email = document.getElementById("userEmail").value;
    const saldo = document.getElementById("userSaldo").value;

    await fetch(API_USERS, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ nome, email, saldo })
    });

    loadUsers();
}

async function loadUsers() {
    const res = await fetch(API_USERS);
    const data = await res.json();

    const list = document.getElementById("userList");
    list.innerHTML = "";

    data.forEach(u => {
        list.innerHTML += `
      <li>
        ${u.nome} - R$ ${u.saldo}
        <button onclick="deleteUser(${u.id})">Excluir</button>
      </li>
    `;
    });
}

async function deleteUser(id) {
    await fetch(`${API_USERS}/${id}`, { method: "DELETE" });
    loadUsers();
}

// ===================== PRODUCTS =====================

async function createProduct() {
    const nome = document.getElementById("prodNome").value;
    const preco = parseFloat(document.getElementById("prodPreco").value);
    const estoque = parseInt(document.getElementById("prodEstoque").value);

    await fetch(API_PRODUCTS, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            nome,
            preco: Number(preco),
            estoque: Number(estoque)
        })
    });

    loadProducts();
}

async function loadProducts() {
    const res = await fetch(API_PRODUCTS);
    const data = await res.json();

    const list = document.getElementById("productList");
    list.innerHTML = "";

    data.forEach(p => {
        list.innerHTML += `
      <li>
        ${p.nome} - R$ ${p.preco} (Estoque: ${p.estoque})
        <button onclick="deleteProduct(${p.id})">Excluir</button>
      </li>
    `;
    });
}

async function deleteProduct(id) {
    await fetch(`${API_PRODUCTS}/${id}`, { method: "DELETE" });
    loadProducts();
}

// ===================== ORDERS =====================

async function createOrder() {
    const user_id = document.getElementById("orderUserId").value;
    const product_id = document.getElementById("orderProductId").value;
    const quantidade = document.getElementById("orderQtd").value;

    await fetch(API_ORDERS, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ user_id, items: [{ product_id, quantidade }] })
    });

    loadOrders();
}

async function loadOrders() {
    const res = await fetch(API_ORDERS);
    const data = await res.json();

    const list = document.getElementById("orderList");
    list.innerHTML = "";

    // 🔥 proteção contra resposta inválida
    const orders = Array.isArray(data) ? data : data.orders;

    if (!orders) return;

    orders.forEach(o => {
        list.innerHTML += `
      <li>
        Pedido #${o.id} - Total: R$ ${o.total}
      </li>
    `;
    });
}

// INIT
loadUsers();
loadProducts();
loadOrders();