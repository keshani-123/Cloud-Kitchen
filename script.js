
/* =================================
   CLOUD KITCHEN - JAVASCRIPT
================================= */

// Shopping Cart
let cart = [];

// Food Menu
const foodItems = [
    {
        id: 1,
        name: "Rice & Curry",
        price: 650
    },
    {
        id: 2,
        name: "Chicken Fried Rice",
        price: 850
    },
    {
        id: 3,
        name: "Homemade Pasta",
        price: 750
    }
];


/* =================================
   DISPLAY FOOD MENU
================================= */

function displayMenu() {

    const menuContainer = document.querySelector(".menu-container");

    if (!menuContainer) return;

    menuContainer.innerHTML = "";

    foodItems.forEach(item => {

        const foodCard = document.createElement("div");

        foodCard.className = "menu-card";

        foodCard.innerHTML = `
            <h3>${item.name}</h3>
            <p>Rs. ${item.price.toLocaleString()}</p>

            <button onclick="addToCart(${item.id})">
                Add to Cart
            </button>
        `;

        menuContainer.appendChild(foodCard);

    });
}


/* =================================
   ADD FOOD TO CART
================================= */

function addToCart(foodId) {

    const selectedFood = foodItems.find(
        item => item.id === foodId
    );

    if (!selectedFood) return;

    const existingItem = cart.find(
        item => item.id === foodId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedFood,
            quantity: 1
        });
    }

    updateCart();

    alert(selectedFood.name + " added to cart!");
}


/* =================================
   UPDATE SHOPPING CART
================================= */

function updateCart() {

    const cartContainer = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    let total = 0;

    let count = 0;

    if (cartContainer) {

        cartContainer.innerHTML = "";

        cart.forEach(item => {

            total += item.price * item.quantity;

            count += item.quantity;

            cartContainer.innerHTML += `
                <div class="cart-item">
                    <span>${item.name}</span>

                    <span>
                        Rs. ${item.price.toLocaleString()}
                        x ${item.quantity}
                    </span>

                    <button onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>
            `;

        });

    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;
        });
    }

    if (cartCount) {
        cartCount.textContent = count;
    }

    if (cartTotal) {
        cartTotal.textContent = "Rs. " + total.toLocaleString();
    }
}


/* =================================
   REMOVE FOOD FROM CART
================================= */

function removeFromCart(foodId) {

    const existingItem = cart.find(
        item => item.id === foodId
    );

    if (!existingItem) return;

    if (existingItem.quantity > 1) {
        existingItem.quantity--;
    } else {
        cart = cart.filter(
            item => item.id !== foodId
        );
    }

    updateCart();
}


/* =================================
   PLACE CUSTOMER ORDER
================================= */

function placeOrder() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    let orderSummary = "Your Order:\n\n";

    let total = 0;

    cart.forEach(item => {

        orderSummary +=
            item.name + " x " + item.quantity + "\n";

        total += item.price * item.quantity;

    });

    orderSummary +=
        "\nTotal: Rs. " + total.toLocaleString();

    alert(orderSummary + "\n\nThank you for choosing Cloud Kitchen!");

    cart = [];

    updateCart();
}


/* =================================
   MOBILE NAVIGATION
================================= */

function toggleMenu() {

    const navigation = document.querySelector("nav");

    if (navigation) {
        navigation.classList.toggle("active");
    }
}


/* =================================
   INITIALIZE WEBSITE
================================= */

document.addEventListener("DOMContentLoaded", function() {

    displayMenu();

    updateCart();

    console.log("Cloud Kitchen website loaded successfully!");

});
