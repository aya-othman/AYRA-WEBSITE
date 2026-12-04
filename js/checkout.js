const checkoutForm = document.getElementById("checkout-form");
const paymentMethodSelect = document.getElementById("payment-method");
const paymentReference = document.getElementById("payment-reference");
const paymentReferenceLabel = paymentReference.previousElementSibling;

const token = localStorage.getItem("ayraToken");

if (!token) {
    window.location.href = "login.html";
}

function togglePaymentReference() {
    const isTransfer = paymentMethodSelect.value === "ElectronicTransfer";

    paymentReference.style.display = isTransfer ? "block" : "none";
    paymentReferenceLabel.style.display = isTransfer ? "block" : "none";
    paymentReference.required = isTransfer;
}

paymentMethodSelect.addEventListener("change", togglePaymentReference);
togglePaymentReference();

checkoutForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = new FormData(checkoutForm);

    const paymentMethod = paymentMethodSelect.value;
    const reference = paymentReference.value.trim();

    if (paymentMethod === "ElectronicTransfer" && !reference) {
        alert("Please enter the payment reference number.");
        return;
    }

    try {
        const cartResponse = await fetch("http://localhost:5086/api/cart", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!cartResponse.ok) {
            throw new Error("Could not check your shopping cart.");
        }

        const cart = await cartResponse.json();

        if (!cart.items || cart.items.length === 0) {
            alert("Your shopping cart is empty!");
            window.location.href = "cart.html";
            return;
        }

        const selectedPaymentText =
            paymentMethodSelect.options[paymentMethodSelect.selectedIndex].text;

        const province = formData.get("province").trim();
        const address = formData.get("address").trim();

        const orderData = {
            recipientName: formData.get("fullName").trim(),
            phone: formData.get("phone").trim(),
            deliveryAddress: province + " - " + address,
            notes: paymentMethod === "ElectronicTransfer"
                ? "Payment channel: " + selectedPaymentText
                : "",
            paymentMethod: paymentMethod,
            paymentReference: paymentMethod === "ElectronicTransfer"
                ? reference
                : ""
        };

        const response = await fetch("http://localhost:5086/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify(orderData)
        });

        const data = await response.json().catch(() => ({}));

        if (response.status === 401) {
            localStorage.removeItem("ayraToken");
            localStorage.removeItem("ayraUser");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            alert(data.message || "Could not place your order.");
            return;
        }

        alert("Your order has been placed successfully!");

        checkoutForm.reset();
        togglePaymentReference();

        window.location.href = "my-orders.html";

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the server. Please try again.");
    }
});