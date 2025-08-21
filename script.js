document.addEventListener('DOMContentLoaded', () => {
    // --- PRODUCT DATA ---
    const products = [
        { id: 1, name: "Pioneer Maize Seeds", category: "Seeds", price: 1250, image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTClh8osKaNr7f68QoyuHzU4VxT_H3cz21AopZp0AJb1YzvtftsDmVLqBk0F_ylQuE3cTUZIj4KA9EuLZRtHkf7S3nL1hYUvYQ6ADYTgKsu" },
        { id: 2, name: "Urea Fertilizer", category: "Fertilizers", price: 266, image: "https://m.media-amazon.com/images/I/61s38zF8kAL._UF1000,1000_QL80_.jpg" },
        { id: 3, name: "Bayer Insecticide", category: "Pesticides", price: 600, image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRqhDQ_2Uw8zNH_c7eRisBU2WTQL-9qCgLZPd6dj4WpvK0VYtH7pG7xzCU4Sf1YfGl-RGmV1FXf1QpWd_diNVtoPo85TI1htl87PqJam5oKWMV5_Pjdxq1sLg" },
        { id: 4, name: "Amistar Fungicide", category: "Pesticides", price: 950, image: "https://www.syngenta.co.in/sites/g/files/kgtney376/files/styles/syn_full_width_scale/public/media/image/2019/07/15/amistar.jpg?itok=TS3DLl7Y" },
        { id: 5, name: "Paddy Seeds", category: "Seeds", price: 449, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYO6hJIU0nP2Jv7difbF5-v6esQym3V7cugQ&s" },
        { id: 6, name: "Wheat Seeds", category: "Seeds", price: 399, image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Vehn%C3%A4pelto_6.jpg" },
        { id: 7, name: "Cotton Seeds", category: "Seeds", price: 599, image: "https://m.media-amazon.com/images/I/81G6B9MRoXL._UF1000,1000_QL80_.jpg" },
        { id: 8, name: "Organic Fertilizer", category: "Fertilizers", price: 749, image: "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/651b96d271c70cafd6ee7b00/vermicompost-copy-640x640.jpg" },
        { id: 9, name: "Herbal Pesticide", category: "Pesticides", price: 949, image: "https://m.media-amazon.com/images/I/61APoJ7ffPL._UF894,1000_QL80_.jpg" },
        { id: 10, name: "Insect Killer", category: "Pesticides", price: 699, image: "https://dehaat.in/_next/image?url=https%3A%2F%2Fdehaat-kheti-prod.s3.amazonaws.com%2Fdjango-summernote%2F2025-03-20%2Fa9416c42-767f-4718-b94f-8ac64108a6c7.png&w=3840&q=75" },
        { id: 11, name: "Hand Sprayer", category: "Tools", price: 1099, image: "https://5.imimg.com/data5/SELLER/Default/2024/3/397623997/MU/OR/LN/161604406/sprayer.jpeg" },
        { id: 12, name: "Drip Irrigation Kit", category: "Irrigation", price: 2499, image: "https://dehaat.in/_next/image?url=https%3A%2F%2Fdehaat-kheti-prod.s3.amazonaws.com%2Fdjango-summernote%2F2021-06-03%2F542c8501-d0d1-44bb-a081-046792b14f3c.jpg&w=3840&q=75" },
        { id: 13, name: "Tractor Attachment", category: "Tools", price: 49999, image: "https://mlhobevaucyf.i.optimole.com/w:1200/h:742/q:mauto/f:best/ig:avif/https://newagri.in/wp-content/uploads/2023/06/AG056_Disc_harrow_1.jpg" },
    ];

    const productGrid = document.getElementById('productGrid');
    const searchInput = document.getElementById('searchInput');
    const categoryFiltersContainer = document.getElementById('categoryFilters');
    const cartCountEl = document.getElementById('cart-count');
    const sortOptions = document.getElementById('sortOptions');

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let user = JSON.parse(localStorage.getItem("user")) || null;

    // Render Products
    function renderProducts(arr) {
        productGrid.innerHTML = "";
        if (arr.length === 0) {
            productGrid.innerHTML = "<p>No products found.</p>";
            return;
        }
        arr.forEach(p => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="product-info">
              <span class="category">${p.category}</span>
              <h4>${p.name}</h4>
              <p class="price">₹${p.price}</p>
              <button class="add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
            </div>
          `;
            productGrid.appendChild(card);
        });
    }

    // Populate categories
    function populateCategories() {
        const cats = ["All", ...new Set(products.map(p => p.category))];
        categoryFiltersContainer.innerHTML = cats.map(c => `
          <div><input type="radio" name="cat" value="${c}" ${c === "All" ? "checked" : ""}> ${c}</div>
        `).join("");
    }

    // Filter & Sort
    function filterAndSort() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCat = document.querySelector('input[name="cat"]:checked').value;
        const sortVal = sortOptions.value;
        let filtered = products;

        if (selectedCat !== "All") {
            filtered = filtered.filter(p => p.category === selectedCat);
        }
        if (searchTerm) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm));
        }
        if (sortVal === "price-asc") filtered.sort((a, b) => a.price - b.price);
        if (sortVal === "price-desc") filtered.sort((a, b) => b.price - a.price);

        renderProducts(filtered);
    }

    // Add to Cart
    productGrid.addEventListener("click", e => {
        if (e.target.classList.contains("add-to-cart-btn")) {
            if (!user) { alert("Please login first!"); return; }
            const id = parseInt(e.target.dataset.id);
            const prod = products.find(p => p.id === id);
            cart.push(prod);
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartCount();
        }
    });

    function updateCartCount() { cartCountEl.textContent = cart.length; }

    function showCart() {
        const cartItemsDiv = document.getElementById("cartItems");
        if (cart.length === 0) { cartItemsDiv.innerHTML = "<p>Cart is empty.</p>"; }
        else {
            cartItemsDiv.innerHTML = cart.map(p => `
            <div class="cart-item"><img src="${p.image}"><span>${p.name}</span> ₹${p.price}</div>
          `).join("");
        }
        openModal("cartModal");
    }

    // Signup/Login 
    document.getElementById("doSignup").onclick = () => {
        const email = document.getElementById("signupEmail").value;
        const pass = document.getElementById("signupPassword").value;
        localStorage.setItem("user", JSON.stringify({ email, pass }));
        alert("Signup successful! Please login.");
        closeModal("signupModal");
    };

    document.getElementById("doLogin").onclick = () => {
        const email = document.getElementById("loginEmail").value;
        const pass = document.getElementById("loginPassword").value;
        const saved = JSON.parse(localStorage.getItem("user"));
        if (saved && saved.email === email && saved.pass === pass) {
            user = saved;
            alert("Login successful!");
            closeModal("loginModal");
        } else {
            alert("Invalid credentials.");
        }
    };

    // Modal helpers
    function openModal(id) { document.getElementById(id).style.display = "flex"; }
    function closeModal(id) { document.getElementById(id).style.display = "none"; }
    window.closeModal = closeModal; // expose for inline buttons

    document.getElementById("loginBtn").onclick = () => openModal("loginModal");
    document.getElementById("signupBtn").onclick = () => openModal("signupModal");
    document.getElementById("cartBtn").onclick = showCart;

    searchInput.addEventListener("input", filterAndSort);
    categoryFiltersContainer.addEventListener("change", filterAndSort);
    sortOptions.addEventListener("change", filterAndSort);

    // Init
    populateCategories();
    filterAndSort();
    updateCartCount();
});