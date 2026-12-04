async function displayAdminProducts() {
    const productsList = document.getElementById("admin-products-list");

    productsList.innerHTML = "<p>Loading products...</p>";

    try {
        const response = await fetch(
            "https://localhost:7286/api/perfumes?page=1&pageSize=100"
        );

        if (!response.ok) {
            productsList.innerHTML = "<p>Could not load products.</p>";
            return;
        }

        const result = await response.json();
        const perfumes = result.items || [];

        productsList.innerHTML = "";

        perfumes.forEach(function (perfume) {
            const productItem = document.createElement("div");
            productItem.className = "admin-product-item";

            const imageUrl = perfume.primaryImage;

            if (imageUrl) {
                const image = document.createElement("img");

                image.src = imageUrl.startsWith("http")
                    ? imageUrl
                    : "https://localhost:7286/" + imageUrl.replace(/^\/+/, "");

                image.alt = perfume.nameEn || "AYRA Perfume";
                image.className = "admin-product-image";

                image.onerror = function () {
                    this.style.display = "none";
                };

                productItem.appendChild(image);
            }

            const info = document.createElement("div");
            info.className = "admin-product-info";

            const name = document.createElement("h4");
            name.textContent = perfume.nameEn || "Unnamed Perfume";

            const arabicName = document.createElement("p");
            arabicName.textContent = perfume.nameAr || "";

            const family = document.createElement("p");
            family.textContent = "Family: " + (perfume.family || "N/A");

            const category = document.createElement("p");
            category.textContent = "Category: " + (perfume.category || "N/A");

            const price = document.createElement("p");
            price.textContent = "Starting Price: $" + perfume.startingPrice;

            const featured = document.createElement("p");
            featured.textContent = perfume.isFeatured
                ? "Featured Product"
                : "Regular Product";

            info.append(name, arabicName, family, category, price, featured);
            productItem.appendChild(info);

            productsList.appendChild(productItem);
        });

    } catch (error) {
        console.error(error);
        productsList.innerHTML = "<p>Cannot connect to the server.</p>";
    }
}
const productsList = document.getElementById("admin-products-list");
const productsButton = document.getElementById("toggle-products-btn");

productsButton.addEventListener("click", function () {
    productsList.classList.toggle("show-products");

    if (productsList.classList.contains("show-products")) {
        productsButton.textContent = "Hide Products";
    } else {
        productsButton.textContent = "View Products";
    }
});

displayAdminProducts();
// User Accounts Management

const usersList = document.getElementById("admin-users-list");
const usersButton = document.getElementById("toggle-users-btn");

async function displayAdminUsers() {
    usersList.innerHTML = "<p>Loading user accounts...</p>";

    try {
        const token = localStorage.getItem("ayraToken");

        const response = await fetch("https://localhost:7286/api/admin/users", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            usersList.innerHTML = "<p>Could not load user accounts.</p>";
            return;
        }

        const users = await response.json();
        usersList.innerHTML = "";

        users.forEach(function (user) {
            const userItem = document.createElement("div");
            userItem.className = "admin-product-item";

            const info = document.createElement("div");
            info.className = "admin-product-info";

            const name = document.createElement("h4");
            name.textContent = user.fullName;

            const email = document.createElement("p");
            email.textContent = "Email: " + user.email;

            const phone = document.createElement("p");
            phone.textContent = "Phone: " + user.phone;

            const roles = document.createElement("p");
            roles.textContent = "Roles: " + (user.roles || []).join(", ");

            const status = document.createElement("p");
            status.textContent = user.isActive ? "Active" : "Disabled";

            info.append(name, email, phone, roles, status);
            userItem.appendChild(info);
            usersList.appendChild(userItem);
        });

    } catch (error) {
        console.error(error);
        usersList.innerHTML = "<p>Cannot connect to the server.</p>";
    }
}

usersButton.addEventListener("click", function () {
    usersList.classList.toggle("show-users");

    if (usersList.classList.contains("show-users")) {
        usersButton.textContent = "Hide User Accounts";
        displayAdminUsers();
    } else {
        usersButton.textContent = "View User Accounts";
    }
});
// Login & Logout Management

const authList = document.getElementById("admin-auth-list");
const authButton = document.getElementById("toggle-auth-btn");
async function displayAuthActivity() {
    authList.innerHTML = "<p>Loading login and logout records...</p>";

    try {
        const token = localStorage.getItem("ayraToken");

        const response = await fetch(
            "https://localhost:7286/api/admin/activity?take=100",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            authList.innerHTML = "<p>Could not load activity records.</p>";
            return;
        }

        const records = await response.json();

        const authRecords = records.filter(function (record) {
            const action = record.action || record.Action || "";
            return ["Login", "Logout"].includes(action);
        });

        authList.innerHTML = "";

        if (authRecords.length === 0) {
            authList.innerHTML = "<p>No login or logout records found.</p>";
            return;
        }

        authRecords.forEach(function (record) {
            const item = document.createElement("div");
            item.className = "admin-product-item";

            const action = record.action || record.Action  || "Unknown";
            const userId = record.userId ?? record.UserId ?? "N/A";
            const date = record.createdAt || record.CreatedAt;

            const title = document.createElement("h4");
            title.textContent = action === "Login"
                ? "User Login"
                : "User Logout";

            const user = document.createElement("p");
            user.textContent = "User ID: " + userId;

            const time = document.createElement("p");
            time.textContent = "Date: " +
                (date ? new Date(date).toLocaleString() : "N/A");

            item.append(title, user, time);
            authList.appendChild(item);
        });

    } catch (error) {
        console.error(error);
        authList.innerHTML = "<p>Cannot connect to the server.</p>";
    }
}

authButton.addEventListener("click", function () {
    authList.classList.toggle("show-auth");

    if (authList.classList.contains("show-auth")) {
        authButton.textContent = "Hide Login & Logout";
        displayAuthActivity();
    } else {
        authButton.textContent = "View Login & Logout";
    }
});
// General System Supervision

const supervisionList = document.getElementById("admin-supervision-list");
const supervisionButton = document.getElementById("toggle-supervision-btn");

async function displaySystemSupervision() {
    supervisionList.innerHTML = "<p>Checking system status...</p>";

    try {
        const token = localStorage.getItem("ayraToken");

        const headers = {
            "Authorization": "Bearer " + token
        };

        const [perfumesResponse, usersResponse, activityResponse] =
            await Promise.all([
                fetch("https://localhost:7286/api/perfumes?page=1&pageSize=1"),
                fetch("https://localhost:7286/api/admin/users", {
                    headers: headers
                }),
                fetch("https://localhost:7286/api/admin/activity?take=1", {
                    headers: headers
                })
            ]);

        supervisionList.innerHTML = "";

        const checks = [
            {
                name: "Backend API",
                success: perfumesResponse.ok
            },
            {
                name: "User Database Access",
                success: usersResponse.ok
            },
            {
                name: "Activity Logs Access",
                success: activityResponse.ok
            }
        ];

        checks.forEach(function (check) {
            const item = document.createElement("p");
            item.textContent = check.name + ": " +
                (check.success ? "Working" : "Unavailable");
            supervisionList.appendChild(item);
        });

        const allWorking = checks.every(function (check) {
            return check.success;
        });

        const status = document.createElement("h4");
        status.textContent = allWorking
            ? "System Status: Operational"
            : "System Status: Partial Issues";

        supervisionList.appendChild(status);

        const updated = document.createElement("p");
        updated.textContent =
            "Last Check: " + new Date().toLocaleString();

        supervisionList.appendChild(updated);

    } catch (error) {
        console.error(error);
        supervisionList.innerHTML =
            "<p>System check failed. Cannot connect to the server.</p>";
    }
}

supervisionButton.addEventListener("click", function () {
    supervisionList.classList.toggle("show-supervision");

    if (supervisionList.classList.contains("show-supervision")) {
        supervisionButton.textContent = "Hide System Supervision";
        displaySystemSupervision();
    } else {
        supervisionButton.textContent = "View System Supervision";
    }
});
// Data Management & Storage

const dataList = document.getElementById("admin-data-list");
const dataButton = document.getElementById("toggle-data-btn");

async function displayDataManagement() {
    dataList.innerHTML = "<p>Loading data management information...</p>";

    try {
        const token = localStorage.getItem("ayraToken");

        const headers = {
            "Authorization": "Bearer " + token
        };

        const [productsResponse, usersResponse, activityResponse] =
            await Promise.all([
                fetch("https://localhost:7286/api/perfumes?page=1&pageSize=100"),
                fetch("https://localhost:7286/api/admin/users", { headers }),
                fetch("https://localhost:7286/api/admin/activity?take=100", { headers })
            ]);

        dataList.innerHTML = "";

        if (productsResponse.ok) {
            const productsData = await productsResponse.json();
            const products = productsData.items || [];

            dataList.innerHTML +=
                `<p>Total Products: ${productsData.total ?? products.length}</p>`;
        } else {
            dataList.innerHTML += "<p>Products Data: Unavailable</p>";
        }

        if (usersResponse.ok) {
            const users = await usersResponse.json();
            dataList.innerHTML += `<p>Total User Accounts: ${users.length}</p>`;
        } else {
            dataList.innerHTML += "<p>User Accounts Data: Unavailable</p>";
        }

        if (activityResponse.ok) {
            const activities = await activityResponse.json();
            dataList.innerHTML +=
                `<p>Activity Records Retrieved: ${activities.length}</p>`;
        } else {
            dataList.innerHTML += "<p>Activity Records: Unavailable</p>";
        }

        dataList.innerHTML +=
            "<p>Data Sources Check Completed.</p>";

    } catch (error) {
        console.error("Data Management Error:", error);
        dataList.innerHTML =
            "<p>Could not load data management information.</p>";
    }
}

dataButton.addEventListener("click", function () {
    dataList.classList.toggle("show-data");

    if (dataList.classList.contains("show-data")) {
        dataButton.textContent = "Hide Data Management";
        displayDataManagement();
    } else {
        dataButton.textContent = "View Data Management";
    }
});