// Get page elements
const searchInput = document.getElementById("search-input");
const filterType = document.getElementById("filter-type");
const sortPrice = document.getElementById("sort-price");
const perfumesContainer = document.querySelector(".perfumes-container");

// Get cart count element
const cartCount = document.getElementById("cart-count");

// Load perfumes
let perfumes = getAyraPerfumes();

// Display perfumes
function displayPerfumes(perfumeList) {

    perfumesContainer.innerHTML = "";

    perfumeList.forEach(function (perfume) {

        const card = document.createElement("div");
        card.className = "perfume-card";
        card.dataset.type = perfume.type;

        const image = document.createElement("img");
        image.src = perfume.image;
        image.alt = perfume.name;

        const name = document.createElement("h3");
        name.textContent = perfume.name;

        const description = document.createElement("p");
        description.textContent = perfume.description;

        const price = document.createElement("span");
        price.textContent = "$" + perfume.price;

        const details = document.createElement("a");
        details.href = "product-details.html?perfume=" + perfume.slug;
        details.className = "details-btn";
        details.textContent = "View Details";

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(price);
        card.appendChild(details);

        perfumesContainer.appendChild(card);

    });

}

// Search and filter perfumes
function filterPerfumes() {

    const searchText = searchInput.value.toLowerCase();
    const selectedType = filterType.value;

    const filteredPerfumes = perfumes.filter(function (perfume) {

        const matchesSearch = perfume.name.toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "all" || perfume.type === selectedType;

        return matchesSearch && matchesType;

    });

    displayPerfumes(filteredPerfumes);

}

// Sort perfumes by price
function sortPerfumes() {

    let sortedPerfumes = [...perfumes];

    if (sortPrice.value === "low-high") {

        sortedPerfumes.sort(function (a, b) {
            return Number(a.price) - Number(b.price);
        });

    } else if (sortPrice.value === "high-low") {

        sortedPerfumes.sort(function (a, b) {
            return Number(b.price) - Number(a.price);
        });

    }

    const searchText = searchInput.value.toLowerCase();
    const selectedType = filterType.value;

    sortedPerfumes = sortedPerfumes.filter(function (perfume) {

        return perfume.name.toLowerCase().includes(searchText) &&
            (selectedType === "all" || perfume.type === selectedType);

    });

    displayPerfumes(sortedPerfumes);

}

// Search event
searchInput.addEventListener("input", filterPerfumes);

// Filter event
filterType.addEventListener("change", filterPerfumes);

// Sort event
sortPrice.addEventListener("change", sortPerfumes);

// Display cart count
const savedCount = Number(localStorage.getItem("ayraCartCount")) || 0;

if (cartCount) {
    cartCount.textContent = savedCount;
}

// Display perfumes when page loads
displayPerfumes(perfumes);