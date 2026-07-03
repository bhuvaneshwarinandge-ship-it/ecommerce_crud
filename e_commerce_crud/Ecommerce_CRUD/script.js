let products = JSON.parse(localStorage.getItem("products")) || [];

let cart = [];

const productsDiv = document.getElementById("products");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");

const modal = document.getElementById("productModal");

document.getElementById("addProductBtn").onclick = () => {
    modal.style.display = "block";
};

document.getElementById("closeModal").onclick = () => {
    modal.style.display = "none";
};

document.getElementById("saveProduct").onclick = function () {

    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;
    const image = document.getElementById("productImage").value;
    const category = document.getElementById("productCategory").value;

    if (name === "" || price === "" || image === "") {
        alert("Please fill all fields");
        return;
    }

    products.push({
        id: Date.now(),
        name: name,
        price: Number(price),
        image: image,
        category: category
    });

    localStorage.setItem("products", JSON.stringify(products));

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productImage").value = "";

    modal.style.display = "none";

    displayProducts();
};

function displayProducts(list = products) {

    productsDiv.innerHTML = "";

    list.forEach(product => {

        productsDiv.innerHTML += `
        <div class="product-card">

            <img src="${product.image}" alt="">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="price">₹${product.price}</p>

                <p>${product.category}</p>

                <button class="addCart"
                onclick="addToCart(${product.id})">
                Add To Cart
                </button>

                <button class="deleteBtn"
                onclick="deleteProduct(${product.id})">
                Delete
                </button>

            </div>

        </div>
        `;
    });
}

function deleteProduct(id) {

    products = products.filter(p => p.id !== id);

    localStorage.setItem("products", JSON.stringify(products));

    displayProducts();
}

function addToCart(id) {

    let product = products.find(p => p.id === id);

    cart.push(product);

    updateCart();
}

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price;

        cartItems.innerHTML += `
            <p>
            ${item.name}
            - ₹${item.price}
            </p>
        `;
    });

    totalPrice.innerText = total;

    cartCount.innerText = cart.length;
}

document.getElementById("search").addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    let filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

document.getElementById("categoryFilter").addEventListener("change", function () {

    if (this.value === "All Categories") {

        displayProducts();

    } else {

        let filtered = products.filter(product =>
            product.category === this.value
        );

        displayProducts(filtered);
    }

});

document.getElementById("darkMode").onclick = function () {

    document.body.classList.toggle("dark");

};

document.getElementById("checkoutBtn").onclick = function () {

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert("Order Placed Successfully!");

    cart = [];

    updateCart();
};

displayProducts();