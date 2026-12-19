
// ==========================================
// CAFE CAMPUS - MAIN JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. ROLE-BASED LOGIN AND ACCESS CONTROL

    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    const roleDestinations = {
        customer: "index.html",
        staff: "staff-dashboard.html",
        cook: "cook-dashboard.html"
    };

    const isLoggedIn = sessionStorage.getItem("cafeCampusLoggedIn") === "true";
    const activeRole = sessionStorage.getItem("cafeCampusRole");
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    // If a user is already signed in, send them to their own workspace.
    if (isLoggedIn && roleDestinations[activeRole]) {
        const isRoleLoginPage = ["customer-login.html", "staff-login.html", "cook-login.html"].includes(currentPage);
        if (currentPage === "login.html" || isRoleLoginPage) {
            window.location.replace(roleDestinations[activeRole]);
        }
    }

    // Handle customer, staff, and cook login forms.
    if (loginForm) {
        function showLoginMessage(message, status) {
            loginMessage.textContent = message;
            loginMessage.classList.remove("error", "success");
            loginMessage.classList.add(status);
            loginMessage.style.display = "block";
        }

        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const identityInput = document.getElementById("loginIdentity");
            const passwordInput = document.getElementById("password");
            const role = loginForm.dataset.role;
            const redirectPage = loginForm.dataset.redirect || roleDestinations[role];

            const identity = identityInput.value.trim().toLowerCase();
            const password = passwordInput.value;

            if (!identity) {
                showLoginMessage("Please enter your email address.", "error");
                return;
            }

            // Customers must use an SEU email. Staff and cooks use their assigned work email.
            const emailPattern = role === "customer"
                ? /^[^\s@]+@seu\.edu\.bd$/
                : /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(identity)) {
                const message = role === "customer"
                    ? "Please use your official @seu.edu.bd university email."
                    : "Please enter a valid work email address.";
                showLoginMessage(message, "error");
                return;
            }

            if (password.trim() === "") {
                showLoginMessage("Please enter your password.", "error");
                return;
            }

            // DEMO LOGIN ONLY:
            // This frontend prototype checks the email format and non-empty password.
            // It does not verify a real student or employee account.
            sessionStorage.setItem("cafeCampusLoggedIn", "true");
            sessionStorage.setItem("cafeCampusRole", role);

            // Keep the previous customer flag for compatibility with older page code.
            if (role === "customer") {
                sessionStorage.setItem("seu_logged_in", "true");
            } else {
                sessionStorage.removeItem("seu_logged_in");
            }

            showLoginMessage("Login successful! Opening your workspace...", "success");

            setTimeout(function () {
                window.location.href = redirectPage;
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

            // Clear the active role and login session
            sessionStorage.removeItem("cafeCampusLoggedIn");
            sessionStorage.removeItem("cafeCampusRole");
            sessionStorage.removeItem("seu_logged_in");

            // Return to the role selection page
            window.location.replace("login.html");

        });

    });

});
