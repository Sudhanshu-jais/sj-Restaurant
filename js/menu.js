const menuItems = [
  { id: 1, name: "Pepperoni Pizza", price: 12, category: "pizza", img: "assets/images/pizza.jpg" },
  { id: 2, name: "Cheese Burger", price: 9, category: "burger", img: "assets/images/burger.jpg" },
  { id: 3, name: "Creamy Pasta", price: 10, category: "pasta", img: "assets/images/pasta.jpg" },
  { id: 4, name: "French Fries", price: 5, category: "burger", img: "assets/images/fries.jpg" },
  { id: 5, name: "Cold Drink", price: 3, category: "drinks", img: "assets/images/drink.jpg" }
];

const menuGrid = document.getElementById("menuGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderMenu(items) {
  menuGrid.innerHTML = "";
  items.forEach(item => {
    menuGrid.innerHTML += `
      <div class="menu-card">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>${item.category}</p>
        <span>$${item.price}</span>
        <button onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = menuItems.find(i => i.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Item added to cart!");
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    if (category === "all") {
      renderMenu(menuItems);
    } else {
      renderMenu(menuItems.filter(item => item.category === category));
    }
  });
});

renderMenu(menuItems);

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = menuItems.find(i => i.id === id);

  cart.push({ ...item, qty: 1 });

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Item added to cart!");
}
