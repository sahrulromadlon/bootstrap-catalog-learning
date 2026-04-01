// CARI PRODUK
const searchInput = document.querySelector('input[type="search"]');
const products = document.querySelectorAll(".col-sm-6.col-md-4");

if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    const keyword = this.value.toLowerCase().trim();

    products.forEach((product) => {
      const titleEl = product.querySelector(".card-title");
      if (!titleEl) return;

      const title = titleEl.textContent.toLowerCase();

      product.style.display = title.includes(keyword) ? "" : "none";
    });
  });
}

// KERANJANG + TOTAL
let cart = [];

function updateTotal() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const totalEl = document.getElementById("totalHarga");
  const countEl = document.getElementById("cartCount");

  if (totalEl) {
    totalEl.textContent = "Rp " + total.toLocaleString("id-ID");
  }

  if (countEl) {
    countEl.textContent = cart.length;
  }
}

// TAMBAH KE KERANJANG
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const card = this.closest(".card");
    if (!card) return;

    const nameEl = card.querySelector(".card-title");
    const priceEl = card.querySelector(".price");

    if (!nameEl || !priceEl) return;

    const name = nameEl.textContent.trim();

    const price = Number(priceEl.dataset.price);

    if (isNaN(price)) return;

    const product = { name, price };

    cart.push(product);
    updateTotal();

    console.log(`${name} ditambahkan ke keranjang`);
  });
});

updateTotal();
