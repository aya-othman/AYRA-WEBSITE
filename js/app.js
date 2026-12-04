const sizeSelect = document.getElementById("perfume-size");
const priceDisplay = document.getElementById("perfume-price");
const addButton = document.getElementById("add-to-cart");

if (sizeSelect && priceDisplay) {
    sizeSelect.addEventListener("change", function () {
        const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
        priceDisplay.textContent = "$" + selectedOption.dataset.price + ".00";
    });
}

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
                        perfumeId: 93,
                        perfumeSizeId: Number(sizeSelect.value),
                        quantity: 1
                    })
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                alert(data.message || "Could not add Royal Oud to cart.");
                return;
            }

            alert("Royal Oud added to cart!");
            window.location.href = "cart.html";

        } catch (error) {
            console.error(error);
            alert("Cannot connect to the server.");
        }
    });
}