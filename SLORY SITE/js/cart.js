const CART_KEY = "slory_cart";
const WHATSAPP_NUMBER = "201029562214"; // رقم واتساب البراند (بكود الدولة من غير +)

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {}
  updateCartCount();
}

function updateCartCount() {
  const total = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart__count").forEach(el => {
    el.textContent = total;
  });
}

function addToCart(id, qty = 1) {
  const cart = getCart();
  const found = cart.find(item => item.id === id);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({ id, qty });
  }
  saveCart(cart);
}

// زرار Add to Cart (بيشتغل على الكروت اللي بتتعمل بالجافاسكريبت كمان)
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-cart");
  if (!btn || !btn.dataset.id) return;

  addToCart(Number(btn.dataset.id));

  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.disabled = false;
  }, 1000);
});

/* ===== صفحة السلة ===== */
const cartList = document.getElementById("cartItems");

// بنرجّع عناصر السلة مربوطة بمنتجاتها الحقيقية، ونتجاهل أي منتج اتمسح من الملف
function getCartItems() {
  return getCart()
    .map(item => ({ ...products.find(p => p.id === item.id), qty: item.qty }))
    .filter(item => item.name);
}

function renderCart() {
  if (!cartList) return;

  const summary = document.getElementById("cartSummary");
  const empty = document.getElementById("cartEmpty");
  const items = getCartItems();

  if (!items.length) {
    cartList.innerHTML = "";
    summary.hidden = true;
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  summary.hidden = false;

  cartList.innerHTML = items.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item__info">
        <h3>${item.name}</h3>
        <span class="cart-item__price">${item.price} EGP</span>
      </div>
      <div class="qty">
        <button class="qty__btn" data-action="dec" aria-label="Decrease">−</button>
        <span>${item.qty}</span>
        <button class="qty__btn" data-action="inc" aria-label="Increase">+</button>
      </div>
      <strong class="cart-item__total">${item.price * item.qty} EGP</strong>
      <button class="cart-item__remove" data-action="remove" aria-label="Remove">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  `).join("");

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById("subtotal").textContent = subtotal + " EGP";
  document.getElementById("total").textContent = subtotal + " EGP";
}

if (cartList) {
  cartList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const id = Number(btn.closest(".cart-item").dataset.id);
    let cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;

    if (btn.dataset.action === "inc") item.qty++;
    if (btn.dataset.action === "dec") item.qty = Math.max(1, item.qty - 1);
    if (btn.dataset.action === "remove") cart = cart.filter(i => i.id !== id);

    saveCart(cart);
    renderCart();
  });
}

/* ===== Checkout عن طريق واتساب ===== */
const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const items = getCartItems();
    if (!items.length) return;

    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    const lines = items.map((item, i) =>
      `${i + 1}. ${item.name} x${item.qty} = ${item.price * item.qty} EGP`
    );

    const message = [
      "Hello SLORY, I would like to place an order:",
      "",
      ...lines,
      "",
      `Total: ${total} EGP`,
      "",
      "Name: ",
      "Phone: ",
      "Address: "
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
  });
}

// تحديث العدّاد والسلة لو اتغيرت في تاب تاني
window.addEventListener("storage", (e) => {
  if (e.key === CART_KEY) {
    updateCartCount();
    renderCart();
  }
});

updateCartCount();
renderCart();