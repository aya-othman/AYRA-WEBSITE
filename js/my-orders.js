const ordersList = document.getElementById("orders-list");
const token = localStorage.getItem("ayraToken");

async function loadOrders() {
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch("http://localhost:5086/api/orders", {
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
            throw new Error("Failed to load orders");
        }

        const orders = await response.json();

        if (orders.length === 0) {
            ordersList.innerHTML =
                "<p class='empty-orders'>You have no orders yet.</p>";
            return;
        }

        ordersList.innerHTML = "";

        orders.forEach(function (order) {
            let productsHTML = "";
            const orderDateValue = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(order.createdAt)
                ? order.createdAt
                : order.createdAt + "Z";
            order.items.forEach(function (item) {
                productsHTML +=
                    "<p>" +
                    item.productName +
                    " | Quantity: " + item.quantity +
                    " | Price: " + item.unitPrice +
                    " | Total: " + item.lineTotal +
                    "</p>";
            });

            ordersList.innerHTML +=
                "<div class='order-card'>" +
                "<h2>Order #" + order.orderNumber + "</h2>" +
                "<p><strong>Date:</strong> " +
            new Date(orderDateValue).toLocaleString() + "</p>" +
            "<p><strong>Status:</strong> " + order.status + "</p>" +
                "<h3>Products:</h3>" +
                productsHTML +
                "<p><strong>Subtotal:</strong> " + order.subtotal + "</p>" +
                "<p><strong>Delivery Fee:</strong> " + order.deliveryFee + "</p>" +
                "<p><strong>Total:</strong> " + order.total + "</p>" +
                "<p><strong>Payment Method:</strong> " + order.paymentMethod + "</p>" +
                "<p><strong>Payment Status:</strong> " + order.paymentStatus + "</p>" +
                "<p><strong>Delivery Address:</strong> " + order.deliveryAddress + "</p>" +
                "</div>";
        });

    } catch (error) {
        console.error(error);
        ordersList.innerHTML =
            "<p class='empty-orders'>Could not load your orders.</p>";
    }
}

loadOrders();