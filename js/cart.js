const cartItems = document.getElementById("cart-items");
const token = localStorage.getItem("ayraToken");

if (!token) {
    window.location.href = "login.html";
}

async function loadCart() {
    try {
        const response = await fetch("https://localhost:7286/api/cart", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (response.status === 401) {
            localStorage.removeItem("ayraToken");
            localStorage.removeItem("ayraUser");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Failed to load cart");
        }

        const cart = await response.json();

        if (!cart.items || cart.items.length === 0) {
            cartItems.innerHTML =
                "<p>Your shopping cart is empty.</p>";
            return;
        }

        let content = "";

        cart.items.forEach(function (item) {
            content +=
                "<div class='cart-product'>" +
                "<h3>" + item.name + "</h3>" +
                "<p>Size: " + (item.size || "Custom Blend") + "</p>" +
                "<p>Price: $" + item.unitPrice + "</p>" +
                "<div class='quantity-controls'>" +
                "<button class='decrease-button' data-id='" + item.id + "'>-</button>" +
                "<span> Quantity: " + item.quantity + " </span>" +
                "<button class='increase-button' data-id='" + item.id + "'>+</button>" +
                "</div>" +
                "<h4>Subtotal: $" + item.lineTotal + "</h4>" +
                "<button class='remove-button' data-id='" + item.id + "'>Remove</button>" +
                "</div><hr>";
        });

        content += "<h2>Total: $" + cart.subtotal + "</h2>";

        cartItems.innerHTML = content;

    } catch (error) {
        console.error(error);
        cartItems.innerHTML =
            "<p>Could not load your shopping cart.</p>";
    }
}

cartItems.addEventListener("click", async function (event) {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const itemId = button.dataset.id;
    const item = await getCartItem(itemId);

    if (!item) {
        return;
    }

    try {
        if (button.classList.contains("increase-button")) {
            await updateQuantity(itemId, item.quantity + 1);

        } else if (button.classList.contains("decrease-button")) {
            if (item.quantity <= 1) {
                await removeItem(itemId);
            } else {
                await updateQuantity(itemId, item.quantity - 1);
            }

        } else if (button.classList.contains("remove-button")) {
            await removeItem(itemId);
        }

        await loadCart();

    } catch (error) {
        console.error(error);
        alert("Could not update your cart.");
    }
});

async function getCartItem(itemId) {
    const response = await fetch("http://localhost:5086/api/cart", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    if (!response.ok) {
        throw new Error("Could not get cart item");
    }

    const cart = await response.json();

    return cart.items.find(function (item) {
        return item.id === Number(itemId);
    });
}

async function updateQuantity(itemId, quantity) {
    const response = await fetch(
        "http://localhost:5086/api/cart/items/" + itemId,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                quantity: quantity
            })
        }
    );

    if (!response.ok) {
        throw new Error("Could not update quantity");
    }
}
async function removeItem(itemId) {
    const response = await fetch(
        "http://localhost:5086/api/cart/items/" + itemId,
        {
            method: "DELETE",
            headers: {
                "Authorization": "Bearer " + token
            }
        }
    );

    if (!response.ok) {
        throw new Error("Could not remove item");
    }
}

loadCart();