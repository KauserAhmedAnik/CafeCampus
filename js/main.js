
// ==========================================
// CAFE CAMPUS - MAIN JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. LOGIN AND ACCESS CONTROL

    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    const isLoginPage = window.location.pathname.endsWith("login.html");

    // Redirect an already logged-in user away from login page
    if (isLoginPage && sessionStorage.getItem("seu_logged_in") === "true") {
        window.location.replace("index.html");
    }

    // Handle login form submission
    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const emailInput = document.getElementById("universityEmail");
            const passwordInput = document.getElementById("password");

            const email = emailInput.value.trim().toLowerCase();
            const password = passwordInput.value;

            // Validate university email
            const emailPattern = /^[^\s@]+@seu\.edu\.bd$/;

            if (!emailPattern.test(email)) {
                loginMessage.textContent =
                    "Please enter your official SEU university email address.";

                loginMessage.style.color = "#dc3545";
                return;
            }

            // Validate password
            if (password.trim() === "") {
                loginMessage.textContent = "Please enter your password.";

                loginMessage.style.color = "#dc3545";
                return;
            }

            // DEMO LOGIN ONLY
            // This does not verify a real student account or password.

            sessionStorage.setItem("seu_logged_in", "true");

            loginMessage.textContent = "Login successful! Redirecting...";
            loginMessage.style.color = "#198754";

            setTimeout(function () {
                window.location.href = "index.html";
            }, 700);

        });
    }


    // 2. PASSWORD VISIBILITY TOGGLE

    const passwordToggle = document.getElementById("passwordToggle");
    const passwordInput = document.getElementById("password");

    if (passwordToggle && passwordInput) {

        passwordToggle.addEventListener("click", function () {

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            const icon = passwordToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-eye", !isPassword);
                icon.classList.toggle("fa-eye-slash", isPassword);
            }

        });
    }


    // 3. MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("show");

            const isExpanded = navLinks.classList.contains("show");

            menuToggle.setAttribute("aria-expanded", isExpanded);

        });
    }


    // 4. SHOPPING CART

    function getCart() {

        try {
            return JSON.parse(localStorage.getItem("cafeCampusCart")) || [];
        } catch (error) {
            return [];
        }

    }

    function saveCart(cart) {
        localStorage.setItem("cafeCampusCart", JSON.stringify(cart));
    }

    function updateCartCount() {

        const cartCount = document.getElementById("cartCount");

        if (!cartCount) return;

        const cart = getCart();

        const totalItems = cart.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);

        cartCount.textContent = totalItems;

    }

    // Add food items to cart
    const addCartButtons = document.querySelectorAll(".add-cart-btn");

    addCartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const name = button.dataset.name;
            const price = Number(button.dataset.price);

            if (!name || !Number.isFinite(price) || price <= 0) {
                return;
            }

            const cart = getCart();

            const existingItem = cart.find(function (item) {
                return item.name === name;
            });

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            saveCart(cart);
            updateCartCount();

            const originalText = button.textContent;

            button.textContent = "Added!";

            setTimeout(function () {
                button.textContent = originalText;
            }, 1000);

        });

    });

    updateCartCount();


    // 5. FAVORITE BUTTONS

    const favoriteButtons = document.querySelectorAll(".favorite-btn");

    let favorites = [];

    try {
        favorites = JSON.parse(localStorage.getItem("cafeCampusFavorites")) || [];
    } catch (error) {
        favorites = [];
    }

    favoriteButtons.forEach(function (button, index) {

        const foodName = button.dataset.name || `food-${index}`;

        const icon = button.querySelector("i");

        const isFavorite = favorites.includes(foodName);

        button.classList.toggle("active", isFavorite);
        button.setAttribute("aria-pressed", isFavorite);

        if (icon) {
            icon.classList.toggle("fa-solid", isFavorite);
            icon.classList.toggle("fa-regular", !isFavorite);
        }

        button.addEventListener("click", function () {

            if (favorites.includes(foodName)) {

                favorites = favorites.filter(function (item) {
                    return item !== foodName;
                });

            } else {

                favorites.push(foodName);

            }

            localStorage.setItem(
                "cafeCampusFavorites",
                JSON.stringify(favorites)
            );

            const nowFavorite = favorites.includes(foodName);

            button.classList.toggle("active", nowFavorite);
            button.setAttribute("aria-pressed", nowFavorite);

            if (icon) {
                icon.classList.toggle("fa-solid", nowFavorite);
                icon.classList.toggle("fa-regular", !nowFavorite);
            }

        });

    });


    // 6. AUTOMATIC FOOTER YEAR

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // 7. LOGOUT FUNCTIONALITY

    const logoutButtons = document.querySelectorAll(".logout-btn");

    logoutButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            // Clear the login session
            sessionStorage.removeItem("seu_logged_in");

            // Return to login page
            window.location.replace("login.html");

        });

    });

});
