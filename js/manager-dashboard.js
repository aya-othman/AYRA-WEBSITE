
// Get Add Product button
const addProductBtn = document.getElementById("add-product-btn");

// Get Add Product form
const addProductForm = document.getElementById("add-product-form");

// Get product fields
const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productType = document.getElementById("product-type");
const productImage = document.getElementById("product-image");
const productDescription = document.getElementById("product-description");

// Get Save Product button
const saveProductBtn = document.getElementById("save-product-btn");
// Show Add Product form and load categories
addProductBtn.addEventListener("click", async function () {
    addProductForm.style.display = "block";

    const token = localStorage.getItem("ayraToken");

    try {
        const response = await fetch(
            "https://localhost:7286/api/perfumes/meta",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            const errorText = await response.text();

            console.log("Orders API Status:", response.status);
            console.log("Orders API Error:", errorText);

            alert("Could not load customer orders. Status: " + response.status);
            return;
        }

        const meta = await response.json();

        const categorySelect = document.getElementById("product-category");
        const familySelect = document.getElementById("product-family");

        categorySelect.innerHTML = '<option value="">Select Category</option>';
        familySelect.innerHTML = '<option value="">Select Family</option>';

        meta.categories.forEach(function (item) {
            categorySelect.innerHTML +=
                ` <option value="${item.id}">${item.nameEn}</option>`;
        });

        meta.families.forEach(function (item) {
            familySelect.innerHTML +=
                `<option value="${item.id}">${item.nameEn}</option>`;
        });

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the server.");
    }
});
// Save new perfume to database
saveProductBtn.addEventListener("click", async function () {

    const name = document.getElementById("product-name").value.trim();
    const nameAr = document.getElementById("product-name-ar").value.trim();

    const descriptionEn = document.getElementById("product-description").value.trim();
    const descriptionAr = document.getElementById("product-description-ar").value.trim();

    const categoryId = Number(document.getElementById("product-category").value);
    const scentFamilyId = Number(document.getElementById("product-family").value);

    const gender = document.getElementById("product-gender").value;
    const concentration = document.getElementById("product-concentration").value;
    const longevity = document.getElementById("product-longevity").value;
    const projection = document.getElementById("product-projection").value;

    const basePrice = Number(document.getElementById("product-price").value);
    const stockQuantity = Number(document.getElementById("product-stock").value);

    const milliliters = Number(document.getElementById("product-size").value);
    const sizePrice = Number(document.getElementById("product-size-price").value);
    const sizeStock = Number(document.getElementById("product-size-stock").value);

    // Validate information
    if (
        !name || !nameAr || !descriptionEn || !descriptionAr ||
    !categoryId || !scentFamilyId
    || !Number.isFinite(basePrice) || basePrice <= 0 
    || !Number.isInteger(stockQuantity) || stockQuantity < 0
    || !Number.isInteger(milliliters) || milliliters <= 0
    || !Number.isFinite(sizePrice) || sizePrice <= 0
    || !Number.isInteger(sizeStock) || sizeStock < 0
    ) {
    alert("Please fill in all fields correctly.");
    return;
}

const slug = name.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

if (!slug) {
    alert("Please enter a valid English perfume name.");
    return;
}

// Prepare data
const payload = {
    nameAr: nameAr,
    nameEn: name,
    slug: slug,
    descriptionAr: descriptionAr,
    descriptionEn: descriptionEn,
    categoryId: categoryId,
    scentFamilyId: scentFamilyId,
    gender: gender,
    concentration: concentration,
    longevity: longevity,
    projection: projection,
    basePrice: basePrice,
    stockQuantity: stockQuantity,
    isActive: true,
    isFeatured: false,

    sizes: [{
        milliliters: milliliters,
        price: sizePrice,
        stockQuantity: sizeStock,
        heightMm: 0,
        widthMm: 0,
        depthMm: 0
    }],

    ingredients: [],
    tags: []
};

const token = localStorage.getItem("ayraToken");

if (!token) {
    alert("Please login with a Manager account.");
    return;
}

try {
    const response = await fetch(
        "https://localhost:7286/api/manager/perfumes",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify(payload)
        }
    );

    if (!response.ok) {
        const error = await response.text();
        console.error("Add perfume error:", error);
        alert("Could not add perfume. Check the Console.");
        return;
    }

    alert("Perfume added successfully!");

    // Clear form
    document.getElementById("product-name").value = "";
    document.getElementById("product-name-ar").value = "";
    document.getElementById("product-description").value = "";
    document.getElementById("product-description-ar").value = "";
    document.getElementById("product-price").value = "";
    document.getElementById("product-stock").value = "10";
    document.getElementById("product-size").value = "30";
    document.getElementById("product-size-price").value = "";
    document.getElementById("product-size-stock").value = "10";

    addProductForm.style.display = "none";

    await displayBackendPerfumes();

} catch (error) {
    console.error(error);
    alert("Cannot connect to the server.");
}
});
// Display existing perfumes in Manager Dashboard

const managerProductsList = document.getElementById("manager-products-list");
const existingPerfumesToggle = document.getElementById("existing-perfumes-toggle");
const managerProductsListSection = document.getElementById("manager-products-list-section");

existingPerfumesToggle.addEventListener("click", async function () {
    managerProductsListSection.hidden = !managerProductsListSection.hidden;

    if (!managerProductsListSection.hidden) {
        await displayBackendPerfumes();
    }
});
async function displayBackendPerfumes() {
    const token = localStorage.getItem("ayraToken");

    if (!token) {
        alert("Please login with a Manager account.");
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(
            "https://localhost:7286/api/manager/perfumes",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            alert("Could not load perfumes.");
            return;
        }

        const perfumes = await response.json();

        managerProductsList.innerHTML = "";

        perfumes.forEach(function (perfume) {
            const productCard = document.createElement("div");

            productCard.className = "manager-product-card";

            productCard.innerHTML = `
                <h4>${perfume.nameEn}</h4>
                <p>${perfume.nameAr}</p>

                <p>Overall Stock:
                    <input type="number" min="0"
                        value="${perfume.stockQuantity}"
                        data-total-stock>
                </p>

                <h5>Sizes Stock</h5>

                ${
                perfume.sizes.map(function (size) {
                    return `
                    <p>
                        ${size.milliliters} ml:
                        <input type="number" min="0"
                            value="${size.stockQuantity}"
                            data-size-id="${size.id}">
                    </p>
                        `;
                }).join("")
            }

                <button type="button"
                    data-action="save-stock"
                    data-id="${perfume.id}">
                    Save Stock
                </button>

                <button type="button"
                    data-action="edit"
                    data-id="${perfume.id}">
                    Edit
                </button>

                <button type="button"
                    data-action="delete"
                    data-id="${perfume.id}">
                    Delete
                </button>
                `;

            managerProductsList.appendChild(productCard);
        });

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the server.");
    }
}
managerProductsList.addEventListener("click", async function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    const action = button.dataset.action;
    const productId = button.dataset.id;
    const token = localStorage.getItem("ayraToken");

    // Delete Product
    if (action === "delete") {
        if (!confirm("Are you sure you want to delete this perfume?")) {
            return;
        }

        try {
            const response = await fetch(
                `https://localhost:7286/api/manager/perfumes/${productId}`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                }
            );

            if (!response.ok) {
                alert("Could not delete perfume.");
                return;
            }

            alert("Perfume deleted successfully!");
            await displayBackendPerfumes();

        } catch (error) {
            console.error(error);
            alert("Cannot connect to the server.");
        }
    }

    // Edit Product
    if (action === "edit") {
        try {
            // Get perfume details
            const detailsResponse = await fetch(
                `https://localhost:7286/api/manager/perfumes/${productId}`,
                {
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                }
            );

            if (!detailsResponse.ok) {
                alert("Could not load perfume details.");
                return;
            }

            const result = await detailsResponse.json();

            console.log("Perfume API response:", result);

            const perfume = result.details || result;
            // Get categories, families and ingredients
            const metaResponse = await fetch(
                "https://localhost:7286/api/perfumes/meta",
                {
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                }
            );

            if (!metaResponse.ok) {
                alert("Could not load perfume information.");
                return;
            }

            const meta = await metaResponse.json();

            const category = meta.categories.find(
                x => x.nameEn === perfume.category
            );

            const family = meta.families.find(
                x => x.nameEn === perfume.family
            );

            if (!category || !family) {
                alert("Category or scent family not found.");
                return;
            }

            const newNameEn = prompt(
                "Enter perfume name:",
                perfume.nameEn
            );
            if (newNameEn === null) return;

            const newNameAr = prompt(
                "Enter Arabic name:",
                perfume.nameAr
            );
            if (newNameAr === null) return;

            const newDescriptionEn = prompt(
                "Enter description:",
                perfume.descriptionEn
            );
            if (newDescriptionEn === null) return;

            const newDescriptionAr = prompt(
                "Enter Arabic description:",
                perfume.descriptionAr
            );
            if (newDescriptionAr === null) return;

            const newBasePrice = prompt(
                "Enter base price:",
                result.basePrice ??
                perfume.basePrice ??
                perfume.startingPrice
            );
            if (newBasePrice === null) return;

            if (
                !newNameEn.trim() ||
                !newNameAr.trim() ||
                !newDescriptionEn.trim() ||
                !newDescriptionAr.trim() ||
                !Number.isFinite(Number(newBasePrice)) ||
                Number(newBasePrice) <= 0
            ) {
                alert("Please enter valid information.");
                return;
            }

            const slug = newNameEn.trim()
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");
            const payload = {
                nameAr: newNameAr.trim(),
                nameEn: newNameEn.trim(),
                slug: slug,
                descriptionAr: newDescriptionAr.trim(),
                descriptionEn: newDescriptionEn.trim(),

                categoryId: category.id,
                scentFamilyId: family.id,

                gender: perfume.gender,
                concentration: perfume.concentration,
                longevity: perfume.longevity,
                projection: perfume.projection,

                basePrice: Number(newBasePrice),
                stockQuantity: perfume.stockQuantity,
                isActive: result.isActive,
                isFeatured: perfume.isFeatured,

                sizes: perfume.sizes.map(size => ({
                    milliliters: size.milliliters,
                    price: size.price,
                    stockQuantity: size.stockQuantity,
                    heightMm: size.heightMm,
                    widthMm: size.widthMm,
                    depthMm: size.depthMm
                })),

                ingredients: perfume.ingredients.map(item => ({
                    ingredientId: item.id,
                    noteLevel: item.noteLevel,
                    percentage: item.percentage
                })),

                tags: Array.isArray(perfume.tags)
                    ? perfume.tags.map(tag => ({
                        type: tag.type,
                        value: tag.value
                    }))
                    : []
            };

            const updateResponse = await fetch(
                `https://localhost:7286/api/manager/perfumes/${productId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify(payload)
                }
            );

            if (!updateResponse.ok) {
                const errorText = await updateResponse.text();
                console.error(errorText);
                alert("Could not update perfume.");
                return;
            }

            alert("Perfume updated successfully!");
            await displayBackendPerfumes();

        } catch (error) {
            console.error(error);
            alert("Cannot connect to the server.");
        }
    }
});

managerProductsList.addEventListener("click", async function (event) {
    const button = event.target.closest('[data-action="save-stock"]');

    if (!button) return;

    const card = button.closest(".manager-product-card");
    const token = localStorage.getItem("ayraToken");

    const stockQuantity = Number(
        card.querySelector("[data-total-stock]").value
    );

    const sizes = Array.from(
        card.querySelectorAll("[data-size-id]")
    ).map(function (input) {
        return {
            id: Number(input.dataset.sizeId),
            stockQuantity: Number(input.value)
        };
    });

    if (!Number.isInteger(stockQuantity) || stockQuantity < 0 ||
    sizes.some(s => !Number.isInteger(s.stockQuantity) || s.stockQuantity < 0)) {
    alert("Please enter valid stock quantities.");
    return;
}

try {
    const response = await fetch(
        `https://localhost:7286/api/manager/perfumes/${button.dataset.id}/stock`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                stockQuantity: stockQuantity,
                sizes: sizes
            })
        }
    );

    if (!response.ok) {
        alert("Could not update stock.");
        return;
    }

    alert("Stock updated successfully!");

} catch (error) {
    console.error(error);
    alert("Cannot connect to the server.");
}
});
// Display Customer Orders
const managerOrdersList = document.getElementById("manager-orders-list");

async function displayManagerOrders() {
    const token = localStorage.getItem("ayraToken");

    if (!token) {
        alert("Please login with a Manager account.");
        return;
    }

    try {
        const response = await fetch(
            "https://localhost:7286/api/manager/orders",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            alert("Could not load customer orders.");
            return;
        }

        const data = await response.json();

        managerOrdersList.innerHTML = "";

        if (!data || data.length === 0) {
            managerOrdersList.innerHTML =
                "<p>No customer orders available</p>";
            return;
        }

        data.forEach(function (item) {

            const order = item.order;
            const orderCard = document.createElement("div");
            orderCard.className = "manager-order-card";

            const title = document.createElement("h4");
            title.textContent = "Order #" + order.orderNumber;
            orderCard.appendChild(title);

            const details = [
                "Customer: " + (item.customer || ""),
                "Phone: " + (item.phone || order.phone || ""),
            "Email: " + (item.email || ""),
            "Payment: " + (order.paymentMethod || ""),
            "Total Price: $" + (order.totalPrice ?? order.total ?? ""),
            "Order Date: " + (order.createdAt || ""),
            "Status: " + (order.status || "Pending")
            ];

        details.forEach(function (detail) {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            orderCard.appendChild(paragraph);
        });

        const productsTitle = document.createElement("h4");
        productsTitle.textContent = "Ordered Products";
        orderCard.appendChild(productsTitle);

        (order.items || []).forEach(function (product) {
            const productParagraph = document.createElement("p");

            productParagraph.textContent =
                (product.perfumeName || product.productName || product.name || "Perfume") +
            " | Quantity: " + product.quantity +
            " | Price: $" + (product.unitPrice ?? product.price ?? "");

        orderCard.appendChild(productParagraph);
    });

    const statusLabel = document.createElement("label");
    statusLabel.textContent = "Update Order Status: ";

    const statusSelect = document.createElement("select");
    statusSelect.className = "order-status-select";
    statusSelect.dataset.orderId = order.id;

    const statuses = [
        "Pending",
        "Confirmed",
        "Preparing",
        "Shipped",
        "Delivered",
        "Cancelled"
    ];

    statuses.forEach(function (status) {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;

        if (status === order.status) {
            option.selected = true;
        }

        statusSelect.appendChild(option);
    });

    // Update status in Backend
    statusSelect.addEventListener("change", async function () {

        const newStatus = statusSelect.value;

        try {
            const updateResponse = await fetch(
                "https://localhost:7286/api/manager/orders/" +
                order.id + "/status",
                {
                    method: "PATCH",
                    headers: {
                        "Authorization": "Bearer " + token,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            if (!updateResponse.ok) {
                alert("Could not update order status.");
                statusSelect.value = order.status;
                return;
            }

            order.status = newStatus;
            alert("Order status updated successfully!");

        } catch (error) {
            console.error(error);
            alert("Cannot connect to the server.");
            statusSelect.value = order.status;
        }
    });

    orderCard.appendChild(statusLabel);
    orderCard.appendChild(statusSelect);

    managerOrdersList.appendChild(orderCard);
});

    } catch (error) {
    console.error(error);
    alert("Cannot connect to the server.");
}
}

displayManagerOrders();
// Save Updated Order Status

managerOrdersList.addEventListener("change", function (event) {

    if (!event.target.classList.contains("order-status-select")) {
        return;
    }

    const orderNumber = Number(event.target.dataset.orderNumber);
    const newStatus = event.target.value;

    const orders = JSON.parse(localStorage.getItem("ayraOrders")) || [];

    const order = orders.find(function (item) {
        return Number(item.orderNumber) === orderNumber;
    });

    if (!order) return;

    order.status = newStatus;
    event.target.className = "order-status-select status-" + newStatus.toLowerCase();
    localStorage.setItem("ayraOrders", JSON.stringify(orders));

    displayManagerOrders();
    updateManagerStatistics();
    alert("Order status updated successfully!");
});
// Update Dashboard Statistics
function updateManagerStatistics() {

    const perfumes = getAyraPerfumes();
    const orders = JSON.parse(localStorage.getItem("ayraOrders")) || [];

    const pendingOrders = orders.filter(function (order) {
        return (order.status || "Pending") === "Pending";
    });

    document.getElementById("total-products-count").textContent = perfumes.length;

    document.getElementById("total-orders-count").textContent = orders.length;

    document.getElementById("pending-orders-count").textContent = pendingOrders.length;
}

updateManagerStatistics();
