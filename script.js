const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search");
const filterSelect = document.getElementById("filter");

// Load products via AJAX
async function loadProducts() {
  const response = await fetch("products.json");
  const products = await response.json();

  function applyFilters() {
    const query = searchInput.value.toLowerCase();
    const category = filterSelect.value;

    let filtered = products.filter((p) => p.name.toLowerCase().includes(query));

    if (category !== "all") {
      filtered = filtered.filter((p) => p.category === category);
    }

    displayProducts(filtered, category);
  }

  // Search event
  searchInput.addEventListener("input", applyFilters);

  // Filter event
  filterSelect.addEventListener("change", applyFilters);

  // Initial display
  displayProducts(products, "all");
}

function displayProducts(items, category) {
  grid.innerHTML = "";

  if (items.length === 0) {
    const message =
      category === "all"
        ? "No products found"
        : `No products found in ${capitalize(category)}`;
    grid.innerHTML = `<div class="no-products">${message}</div>`;
    return;
  }

  items.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-details">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

loadProducts();
