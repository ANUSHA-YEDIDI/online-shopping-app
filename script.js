const productsContainer = document.getElementById("productsContainer");
const cartsContainer = document.getElementById("cartsContainer");
const feedbackElement = document.getElementById("feedback");
const clearCartBtn = document.getElementById("clearCart");
const sortBtn = document.getElementById("sortBtn");

const products = [
  { id: 1, name: "Laptop", price: 500000 },
  { id: 2, name: "Phone", price: 200000 },
  { id: 3, name: "Tablet", price: 5000 },
  { id: 4, name: "Smartwatch", price: 1000 },
  { id: 5, name: "Headphones", price: 500 },
];

const cart = [];

/* ------------------ DISPLAY PRODUCTS ------------------ */
products.forEach(function (product) {
  const { id, name, price } = product;

  const productRow = document.createElement("div");
  productRow.className = "product-row";

  productRow.innerHTML = `
    <p>${name} - Rs. ${price}</p>
    <button>Add to Cart</button>
  `;

  const button = productRow.querySelector("button");

  button.addEventListener("click", function () {
    addToCart(id);
  });

  productsContainer.appendChild(productRow);
});

/* ------------------ ADD TO CART ------------------ */
function addToCart(id) {
  id = Number(id);

  const isProductAlreadyAdded = cart.some(function (product) {
    return product.id === id;
  });

  if (isProductAlreadyAdded) {
    updateUserFeedback("Item is already added to the cart!", "error");
    return;
  }

  const productToAdd = products.find(function (product) {
    return product.id === id;
  });

  cart.push(productToAdd);

  updateUserFeedback(`${productToAdd.name} is added to the cart!`, "success");

  renderCartDetails();
}

/* ------------------ RENDER CART ------------------ */
function renderCartDetails() {
  cartsContainer.innerHTML = ""; // Clear old cart UI

  cart.forEach(function (product) {
    const { id, name, price } = product;

    const cartItemRow = document.createElement("div");
    cartItemRow.className = "product-row";

    cartItemRow.innerHTML = `
      <p>${name} - Rs. ${price}</p>
      <button>Remove</button>
    `;

    const removeBtn = cartItemRow.querySelector("button");

    removeBtn.addEventListener("click", function () {
      removeFromCart(id);
    });

    cartsContainer.appendChild(cartItemRow);
  });
  let totalPrice = 0;
  console.log("cart", cart);
  for (let i = 0; i < cart.length; i++) {
    totalPrice = totalPrice + cart[i].price;
  }
  document.getElementById("totalPrice").textContent = `Rs. ${totalPrice}`;
}

/* ------------------ REMOVE FROM CART ------------------ */
function removeFromCart(id) {
  const index = cart.findIndex(function (product) {
    return product.id === id;
  });

  if (index !== -1) {
    cart.splice(index, 1);
  }

  updateUserFeedback("Item removed from cart!", "error");
  renderCartDetails();
}

/* ------------------ FEEDBACK FUNCTION ------------------ */
let timerId;

function updateUserFeedback(msg, type) {
  clearTimeout(timerId);

  feedbackElement.style.display = "block";
  feedbackElement.textContent = msg;

  if (type === "success") {
    feedbackElement.style.backgroundColor = "green";
  } else {
    feedbackElement.style.backgroundColor = "red";
  }

  timerId = setTimeout(function () {
    feedbackElement.style.display = "none";
  }, 3000);
}

clearCartBtn.addEventListener("click", () => {
  cart.length = 0;
  renderCartDetails();
  updateUserFeedback("Cart is cleared", "success");
});

sortBtn.addEventListener("click", () => {
  cart.sort(function (item1, item2) {
    return item1.price - item2.price;
  });
  renderCartDetails();
});
