const sizeSelect = document.getElementById("perfume-size");
const priceDisplay = document.getElementById("perfume-price");
console.log(sizeSelect);
console.log(priceDisplay);

const addButton = document.getElementById("add-to-cart");
const cartDisplay = document.getElementById("cart-count");

// Update perfume price when size changes
if (sizeSelect && priceDisplay) {
    sizeSelect.addEventListener("change", function () {
        const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
        priceDisplay.textContent = "$" + selectedOption.dataset.price + ".00";
    });
}

// Add Golden Vanilla to backend cart
if (addButton) {
    addButton.addEventListener("click", async function () {
        const token = localStorage.getItem("ayraToken");

        if (!token) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        try {
            const response = await fetch(
                "https://localhost:7286/api/cart/items",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        perfumeId: 91,
                        perfumeSizeId: Number(sizeSelect.value),
                        quantity: 1
                    })
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                alert(data.message || "Could not add Golden Vanilla to cart.");
                return;
            }

            alert("Golden Vanilla added to cart!");
            window.location.href = "cart.html";

        } catch (error) {
            console.error(error);
            alert("Cannot connect to the server.");
        }
    });
}