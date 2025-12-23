
function getCart() {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// function for registering the user
function registerUser(e) {
    e.preventDefault();

    const form = e.target;

    const username = form.username.value.trim();
    const password = form.password.value.trim();
    const first_name = form.first_name.value.trim();
    const last_name = form.last_name.value.trim();
    const email = form.email.value.trim();

    const csrfToken = form.querySelector('[name=csrfmiddlewaretoken]').value;
    const errorBox = document.querySelector('.error-message');


    const clearError = () => {
        if (!errorBox) return;
        errorBox.textContent = '';
        errorBox.classList.remove('show');
    };

    const showError = (msg) => {
        if (!errorBox) {
            alert(msg);
            return;
        }
        errorBox.textContent = msg;
        errorBox.classList.remove('show'); 
        void errorBox.offsetWidth;
        errorBox.classList.add('show');
    };

    clearError();


    if (!username || !password || !first_name || !last_name || !email) {
        showError("All fields are required.");
        return;
    }

    if (username.length < 3) {
        showError("Username must be at least 3 characters.");
        return;
    }

    if (password.length < 6) {
        showError("Password must be at least 6 characters.");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError("Please enter a valid email address.");
        return;
    }

    const payload = {
        username: username,
        password: password,
        first_name: first_name,
        last_name: last_name,
        email: email
    };

    fetch('/register/', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken
        },
        body: JSON.stringify(payload)
    })
    .then(res => res.text())
    .then(text => {
        let data;
        try {
            data = JSON.parse(text);
        } catch {
            showError("Server returned invalid response.");
            return;
        }

        if (data.success) {
            window.location.href = '/login';
        } else {
            showError(data.message || "Registration failed.");
        }
    })
    .catch(() => {
        showError("Server error. Please try again.");
    });
}

// function for logging in the user
function loginUser(e) {
    e.preventDefault();

    const form = e.target;
    const username = form.username.value.trim();
    const password = form.password.value.trim();

    const csrfToken = form.querySelector('[name=csrfmiddlewaretoken]').value;
    const errorBox = document.querySelector('.error-message');


    errorBox.textContent = "";
    errorBox.classList.remove("show");


    if (!username || !password) {
        errorBox.textContent = 'Username and password are required.';
        errorBox.style.display = 'block';
        errorBox.textContent = msg;
        errorBox.classList.remove("show");   
        void errorBox.offsetWidth;           
        errorBox.classList.add("show");     

        return;
    }

    fetch('/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    })
        .then(response => response.json())
        .then(data => {
            console.log('LOGIN RESPONSE:', data);

            if (data.success) {
                
                window.location.href = '/catalog';
            } else {
         
                errorBox.textContent = data.message || 'Invalid username or password.';
                errorBox.style.display = 'block';


            }
        })
        .catch(error => {
            console.error('LOGIN ERROR:', error);
            errorBox.textContent = 'Server error. Please try again.';
            errorBox.style.display = 'block';
        });
}



document.addEventListener("DOMContentLoaded", function () { })

// event listener for the sort by price button in catalogue.html
document.addEventListener("DOMContentLoaded", function () {
    const sortBtn = document.getElementById("sortPriceBtn");
    const container = document.querySelector(".ProductsContainer");

    let ascending = true; // toggle

    if (sortBtn) {
        sortBtn.addEventListener("click", () => {
            const cards = Array.from(container.querySelectorAll(".ProductCard"));

            cards.sort((a, b) => {
                const priceA = parseFloat(a.getAttribute("data-price"));
                const priceB = parseFloat(b.getAttribute("data-price"));
                return ascending ? priceA - priceB : priceB - priceA;
            });

            // Re-append in new order
            cards.forEach(card => container.appendChild(card));

            // Toggle direction
            ascending = !ascending;
            sortBtn.textContent = ascending ? "Order By Price ↑" : "Order By Price ↓";
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    menuIcon = document.getElementById("menu");
    overlay = document.getElementById("overlay");
    cross = document.getElementById("cross");

    menuIcon.addEventListener("click", showMenu);
    overlay.addEventListener("click", hideMenu);
    cross.addEventListener("click", hideMenu);
});

function showMenu() {
    let sideMenu = document.getElementById("side-menu");
    let overlay = document.getElementById("overlay");

    sideMenu.classList.remove("hidden");
    overlay.classList.remove("hidden");
}

function hideMenu() {
    let sideMenu = document.getElementById("side-menu");
    let overlay = document.getElementById("overlay");

    sideMenu.classList.add("hidden");
    overlay.classList.add("hidden");
}