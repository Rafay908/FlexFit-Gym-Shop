
// This array holds everything currently in the cart.
// Each item will look like: { name: "Yoga Mat", price: 24.99, quantity: 1 }
let cart = [];

//  GRAB ELEMENTS FROM THE PAGE 
const cartToggle = document.getElementById("cartToggle");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItemsContainer = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

// OPEN / CLOSE CART SIDEBAR 
cartToggle.addEventListener("click", function () {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("open");
});

function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("open");
}

cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart); // clicking the dark background also closes it

// ADD TO CART 
// Grab every "Add to Cart" button on the page
const addToCartButtons = document.querySelectorAll(".btn-add-cart");

addToCartButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Find the parent product card so we can read its data attributes
    const card = button.closest(".product-card");
    const name = card.getAttribute("data-name");
    const price = parseFloat(card.getAttribute("data-price"));

    addItemToCart(name, price);
    cartPanel.classList.add("open"); // auto-open cart so the user sees it was added
    cartOverlay.classList.add("open");
  });
});

function addItemToCart(name, price) {
  // Check if this item is already in the cart
  const existingItem = cart.find(function (item) {
    return item.name === name;
  });

  if (existingItem) {
    existingItem.quantity += 1; // already in cart, just bump the quantity
  } else {
    cart.push({ name: name, price: price, quantity: 1 }); // new item
  }

  renderCart();
}

// REMOVE FROM CART 
function removeItemFromCart(name) {
  cart = cart.filter(function (item) {
    return item.name !== name;
  });
  renderCart();
}

//  RENDER CART
function renderCart() {
  cartItemsContainer.innerHTML = ""; // clear old content first

  let total = 0;
  let totalItems = 0;

  cart.forEach(function (item) {
    total += item.price * item.quantity;
    totalItems += item.quantity;

    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");
    itemDiv.innerHTML = `
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</p>
      </div>
      <button class="cart-item-remove" data-name="${item.name}">&times;</button>
    `;
    cartItemsContainer.appendChild(itemDiv);
  });

  // Wire up the remove buttons we just created
  document.querySelectorAll(".cart-item-remove").forEach(function (btn) {
    btn.addEventListener("click", function () {
      removeItemFromCart(btn.getAttribute("data-name"));
    });
  });

  cartCountEl.textContent = totalItems;
  cartTotalEl.textContent = "$" + total.toFixed(2);
}


const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stops the page from reloading (the browser's default form behavior)

    const nameValue = document.getElementById("name").value;
    const formStatus = document.getElementById("formStatus");

    formStatus.textContent = "Thanks, " + nameValue + "! We'll get back to you soon.";

    contactForm.reset(); // clears all the input fields back to empty
  });
}

// Checkout button functionality
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutStatus = document.getElementById("checkoutStatus");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      checkoutStatus.textContent = "Your cart is empty. Add something first!";
      checkoutStatus.style.color = "#E1372B";
      return;
    }

    checkoutStatus.textContent = "Thanks for your order! We'll process it shortly.";
    checkoutStatus.style.color = "#2E7D32";

    cart = [];
    renderCart();
  });
}

