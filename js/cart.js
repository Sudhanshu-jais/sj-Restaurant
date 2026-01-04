let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsDiv = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

function renderCart() {
  cartItemsDiv.innerHTML = "";

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    totalPriceEl.textContent = "0";

    // ✅ IMPORTANT: clear localStorage when cart is empty
    localStorage.removeItem("cart");
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    const qty = item.qty || 1;
    total += item.price * qty;

    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>$${item.price}</p>
        </div>
        <div class="cart-actions">
          <button onclick="changeQty(${index}, -1)">-</button>
          <span>${qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
          <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  totalPriceEl.textContent = total;

  // ✅ Always sync storage
  localStorage.setItem("cart", JSON.stringify(cart));
}


function changeQty(index, change) {
  cart[index].qty = (cart[index].qty || 1) + change;
  if (cart[index].qty <= 0) cart[index].qty = 1;
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}


renderCart();

