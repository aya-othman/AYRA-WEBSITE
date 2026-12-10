// Get selected perfume from URL
const urlParams = new URLSearchParams(window.location.search);
const selectedPerfume = urlParams.get("perfume");
console.log("Selected perfume:", selectedPerfume);
// Perfume information
    const perfumes = {
        "amber-dream": {
            name: "Amber Dream",
            image: "assets/images/amber-dream.jpg",
            description: "A warm and elegant fragrance with rich amber notes.",
            family: "Oriental",
            scent: "Warm, Sweet and Elegant",
            longevity: "Long Lasting",
            projection: "Moderate",
            prices: { 30: 30, 50: 45, 100: 80 }
        },

        "mystic-rose": {
            name: "Mystic Rose",
            image: "assets/images/mystic-rose.jpg",
            description: "A romantic fragrance with delicate and elegant rose notes.",
            family: "Floral",
            scent: "Soft, Romantic and Fresh",
            longevity: "Long Lasting",
            projection: "Moderate",
            prices: { 30: 25, 50: 40, 100: 70 }
        },

        "velvet-night": {
            name: "Velvet Night",
            image: "assets/images/velvet-night.jpg",
            description: "A mysterious and luxurious fragrance for elegant evenings.",
            family: "Oriental",
            scent: "Deep, Warm and Intense",
            longevity: "Very Long Lasting",
            projection: "Strong",
            prices: { 30: 35, 50: 55, 100: 95 }
        },

        "silk-blossom": {
            name: "Silk Blossom",
            image: "assets/images/silk-blossom.jpg",
            description: "A delicate fragrance inspired by beautiful blooming flowers.",
            family: "Floral",
            scent: "Fresh, Delicate and Romantic",
            longevity: "Long Lasting",
            projection: "Soft",
            prices: { 30: 28, 50: 42, 100: 75 }
        },

        "amber-wood": {
            name: "Amber Wood",
            image: "assets/images/amber-wood.jpg",
            description: "A rich fragrance combining warm amber and elegant woods.",
            family: "Woody",
            scent: "Warm, Woody and Deep",
            longevity: "Very Long Lasting",
            projection: "Strong",
            prices: { 30: 40, 50: 60, 100: 105 }
        },

        "white-musk": {
            name: "White Musk",
            image: "assets/images/white-musk.jpg",
            description: "A clean and gentle fragrance with soft musk notes.",
            family: "Fresh",
            scent: "Clean, Soft and Powdery",
            longevity: "Moderate",
            projection: "Soft",
            prices: { 30: 25, 50: 38, 100: 68 }
        },

        "berry-touch": {
            name: "Berry Touch",
            image: "assets/images/berry-touch.jpg",
            description: "A playful fragrance with sweet and fruity berry notes.",
            family: "Sweet",
            scent: "Fruity, Sweet and Juicy",
            longevity: "Long Lasting",
            projection: "Moderate",
            prices: { 30: 30, 50: 44, 100: 78 }
        },

        "sandal-mystery": {
            name: "Sandal Mystery",
            image: "assets/images/sandal-mystery.jpg",
            description: "A sophisticated fragrance with rich sandalwood notes.",
            family: "Woody",
            scent: "Warm, Creamy and Woody",
            longevity: "Very Long Lasting",
            projection: "Strong",
            prices: { 30: 38, 50: 58, 100: 100 }
        },

        "fresh-breeze": {
            name: "Fresh Breeze",
            image: "assets/images/fresh-breeze.jpg",
            description: "A refreshing fragrance inspired by a cool summer breeze.",
            family: "Fresh",
            scent: "Light, Fresh and Clean",
            longevity: "Moderate",
            projection: "Soft",
            prices: { 30: 24, 50: 35, 100: 62 }
        },

        "velvet-amber": {
            name: "Velvet Amber",
            image: "assets/images/velvet-amber.jpg",
            description: "An elegant fragrance with smooth and warm amber notes.",
            family: "Oriental",
            scent: "Sweet, Warm and Luxurious",
            longevity: "Long Lasting",
            projection: "Moderate",
            prices: { 30: 35, 50: 52, 100: 90 }
        }
    };
// Display selected perfume information
if (selectedPerfume && perfumes[selectedPerfume]) {

    const perfume = perfumes[selectedPerfume];

    document.querySelector(".product-details > img").src = perfume.image;
    document.querySelector(".product-details > img").alt = perfume.name;

    document.querySelector(".details-text h1").textContent = perfume.name;

    document.querySelector(".details-text > p").textContent = perfume.description;

    const info = document.querySelectorAll(".perfume-info p");

    info[0].innerHTML = "<strong>Fragrance Family:</strong> " + perfume.family;
    info[1].innerHTML = "<strong>Scent:</strong> " + perfume.scent;
    info[2].innerHTML = "<strong>Longevity:</strong> " + perfume.longevity;
    info[3].innerHTML = "<strong>Projection:</strong> " + perfume.projection;
}

// Get the size selection
const sizeSelect = document.getElementById("perfume-size");
const perfumePrice = document.getElementById("perfume-price");
const addToCartButton = document.getElementById("add-to-cart");

let apiPerfume = null;

// Load perfume data from the backend
async function loadPerfumeSizes() {
    try {
        const response = await fetch(
            `https://localhost:7286/api/perfumes/slug/${selectedPerfume}`
        );

        if (!response.ok) {
            alert("Could not load perfume sizes.");
            return;
        }

        apiPerfume = await response.json();

        sizeSelect.innerHTML = "";

        apiPerfume.sizes.forEach(function (size) {
            const option = document.createElement("option");

            option.value = size.id;
            option.textContent = size.milliliters + " ml";

            sizeSelect.appendChild(option);
        });

        const defaultSize = apiPerfume.sizes.find(
            size => size.milliliters === 50
        ) || apiPerfume.sizes[0];

        if (defaultSize) {
            sizeSelect.value = String(defaultSize.id);
            updatePrice();
        }

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the server.");
    }
}

// Update displayed price
function updatePrice() {
    const perfume = perfumes[selectedPerfume];

    if (!perfume) return;

    const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
    if (!selectedOption) return;

    const selectedSize = parseInt(selectedOption.textContent);
    const price = perfume.prices[selectedSize];

    if (price !== undefined) {
        perfumePrice.textContent = "$" + price.toFixed(2);
    }
}

// Load sizes when the page opens
loadPerfumeSizes();

// Add perfume to backend cart
addToCartButton.addEventListener("click", async function () {
    const token = localStorage.getItem("ayraToken");

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    if (!apiPerfume || !sizeSelect.value) {
        alert("Please wait until perfume sizes are loaded.");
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
                    perfumeId: apiPerfume.id,
                    perfumeSizeId: Number(sizeSelect.value),
                    quantity: 1
                })
            }
        );

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            alert(data.message || "Could not add perfume to cart.");
            return;
        }

        alert("Perfume added to cart successfully!");
        window.location.href = "cart.html";

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the server.");
    }
});
