// Get cart from localStorage or create empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
function addToCart(product, price) {

    cart.push({
        name: product,
        price: price
    });

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart count
    updateCartCount();

    alert(product + " added to cart");
}

// Update cart count in navbar
function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.innerText = cart.length;
    }
}

// Display cart items in cart page
function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartTable = document.getElementById("cartItems");

    let total = 0;

    cartTable.innerHTML = "";

    cart.forEach((item, index) => {

        total += item.price;

        cartTable.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">
                Remove
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("total").innerText = "₹" + total;

    updateCartCount();
}

// Remove item from cart
function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}