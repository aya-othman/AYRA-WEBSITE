console.log("Character Encoding:", document.characterSet);
console.log("Arabic Test:", "الورد والياسمين والعنبر");
// AYRA - Fragrance Notes Selection

const fragranceFamilies = document.querySelectorAll(
    'input[name="fragrance-family"]'
);
const intensityContainer = document.getElementById(
    "fragrance-intensity-container"
);
const longevityContainer = document.getElementById(
    "fragrance-longevity-container"
);

longevityContainer.style.display = "none";
intensityContainer.style.display = "none";

const notesContainer = document.getElementById(
    "fragrance-notes-container"
);

const notesList = document.getElementById(
    "fragrance-notes-list"
);
// Create Perfume Button
const createPerfumeButtonContainer = document.getElementById(
    "create-perfume-button-container"
);

createPerfumeButtonContainer.style.display = "none";
// Check if all perfume preferences are selected
function updateCreatePerfumeButton() {

    const selectedFamily = document.querySelector(
        'input[name="fragrance-family"]:checked'
    );

    const selectedNote = document.querySelector(
        'input[name="fragrance-notes"]:checked'
    );

    const selectedIntensity = document.querySelector(
        'input[name="fragrance-intensity"]:checked'
    );

    const selectedLongevity = document.querySelector(
        'input[name="fragrance-longevity"]:checked'
    );

    if (
        selectedFamily &&
        selectedNote &&
        selectedIntensity &&
        selectedLongevity
    ) {
        createPerfumeButtonContainer.style.display = "flex";
    } else {
        createPerfumeButtonContainer.style.display = "none";
    }
}
// Fragrance notes grouped by family
const fragranceNotes = {
    Floral: ["Rose | الورد", "Jasmine | الياسمين", "Lavender | اللافندر"],
    Woody: ["Sandalwood | خشب الصندل", "Cedarwood | خشب الأرز"],
    Oriental: ["Amber | العنبر", "Musk | المسك", "Spices | التوابل"],
    Fresh: ["Citrus | الحمضيات", "Mint | النعناع", "Aquatic | الروائح المائية"],
    Sweet: ["Vanilla | الفانيليا", "Caramel | الكراميل", "Chocolate | الشوكولا"]
};

// Display notes according to selected families
function updateFragranceNotes() {

    const selectedFamilies = Array.from(fragranceFamilies)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);

    notesList.innerHTML = "";
    if (selectedFamilies.length === 0) {
        notesContainer.style.display = "none";
        intensityContainer.style.display = "none";
        return;
    }

    notesContainer.style.display = "block";
    intensityContainer.style.display = "none";
    selectedFamilies.forEach(family => {

        const group = document.createElement("div");
        group.className = "fragrance-note-group";

        const title = document.createElement("h4");
        title.textContent = family;

        const grid = document.createElement("div");
        grid.className = "fragrance-notes-grid";

        fragranceNotes[family].forEach(note => {

            const label = document.createElement("label");
            label.className = "fragrance-note-option";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.name = "fragrance-notes";
            checkbox.value = note;
            checkbox.addEventListener("change", function () {

                const selectedNotes = notesList.querySelectorAll(
                    'input[name="fragrance-notes"]:checked'
                );

                if (selectedNotes.length > 0) {
                    intensityContainer.style.display = "block";
                } else {
                    intensityContainer.style.display = "none";
                }
                updateCreatePerfumeButton();
            });
            const span = document.createElement("span");
            span.textContent = note;

            label.appendChild(checkbox);
            label.appendChild(span);

            grid.appendChild(label);
        });

        group.appendChild(title);
        group.appendChild(grid);

        notesList.appendChild(group);
    });
}

// Listen for family selection changes
fragranceFamilies.forEach(checkbox => {
    checkbox.addEventListener("change", function () {
        updateFragranceNotes();
        updateCreatePerfumeButton();
    });
});

// Get selected fragrance intensity
const fragranceIntensityOptions = document.querySelectorAll(
    'input[name="fragrance-intensity"]'
);

// Listen for intensity selection
fragranceIntensityOptions.forEach(option => {
    option.addEventListener("change", function () {

        const selectedIntensity = this.value;

        console.log("Selected Fragrance Intensity:", selectedIntensity);

        longevityContainer.style.display = "block";

        updateCreatePerfumeButton();
    });
});

// Get fragrance longevity options
const fragranceLongevityOptions = document.querySelectorAll(
    'input[name="fragrance-longevity"]'
);

// Listen for longevity selection
fragranceLongevityOptions.forEach(option => {
    option.addEventListener("change", function () {

        const selectedLongevity = this.value;

        console.log("Selected Fragrance Longevity:", selectedLongevity);

        updateCreatePerfumeButton();
    });
});
// Listen for intensity selection
fragranceIntensityOptions.forEach(option => {
    option.addEventListener("change", function () {

        const selectedIntensity = this.value;

        console.log("Selected Fragrance Intensity:", selectedIntensity);

        longevityContainer.style.display = "block";

    });

    // Get fragrance longevity options
const fragranceLongevityOptions = document.querySelectorAll(
    'input[name="fragrance-longevity"]'
);

// Listen for longevity selection
fragranceLongevityOptions.forEach(option => {
    option.addEventListener("change", function() {

        const selectedLongevity = this.value;

        console.log("Selected Fragrance Longevity:", selectedLongevity);

    });
});
});
const createPerfumeButton = document.getElementById("create-perfume-btn");

const customPerfumeResult = document.getElementById("custom-perfume-result");
let createdBlendId = null;

createPerfumeButton.addEventListener("click", async function () {
    const selectedFamilies = Array.from(fragranceFamilies)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);

    const selectedNotes = Array.from(
        document.querySelectorAll(
            'input[name="fragrance-notes"]:checked'
        )
    ).map(checkbox => checkbox.value);

    const selectedIntensity = document.querySelector(
        'input[name="fragrance-intensity"]:checked'
    );

    const selectedLongevity = document.querySelector(
        'input[name="fragrance-longevity"]:checked'
    );

    if (
        selectedFamilies.length === 0 ||
        selectedNotes.length === 0 ||
        !selectedIntensity ||
        !selectedLongevity
    ) {
        alert("Please complete all perfume preferences.");
        return;
    }

    const token = localStorage.getItem("ayraToken");

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    const preferences =
        "Fragrance families: " + selectedFamilies.join(", ") +
        ". Notes: " + selectedNotes.join(", ") +
        ". Intensity: " + selectedIntensity.value +
        ". Longevity: " + selectedLongevity.value;

    try {
        const response = await fetch(
            "https://localhost:7286/api/custom-blends",
            {

                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    name: "My Custom Perfume",
                    preferences: preferences,
                    language: "en"
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Could not create your perfume.");
            return;
        }

        createdBlendId = data.id;

        document.getElementById("perfume-name").textContent =
            data.name;

        document.getElementById("perfume-description").textContent =
            data.suggestedDescriptionEn;

        document.getElementById("perfume-ingredients").textContent =
            "Selected Notes: " + selectedNotes.join(", ");

        document.getElementById("perfume-intensity").textContent =
            "Intensity: " + selectedIntensity.value;

        document.getElementById("perfume-longevity").textContent =
            "Longevity: " + selectedLongevity.value;

        customPerfumeResult.style.display = "block";

        customPerfumeResult.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the server.");
    }
});
// Update Perfume Price Based on Selected Size

// Remember Selected Perfume Size

const perfumeSizeOptions = document.querySelectorAll(
    'input[name="perfume-size"]'
);

const perfumePrice = document.getElementById("perfume-price");

const savedSize = localStorage.getItem("ayraSelectedPerfumeSize");

perfumeSizeOptions.forEach(option => {

    if (option.value === savedSize) {
        option.checked = true;

        perfumePrice.textContent = "Price: $" + option.dataset.price;
    }

    option.addEventListener("change", function () {

        const selectedPrice = this.dataset.price;

        localStorage.setItem("ayraSelectedPerfumeSize", this.value);

        perfumePrice.textContent = "Price: $" + selectedPrice;

    });

});

perfumeSizeOptions.forEach(option => {

    option.addEventListener("change", function () {

        const selectedPrice = this.dataset.price;

        perfumePrice.textContent = "Price: $" + selectedPrice;

    });

});
// Add Original Custom Perfume to Cart
const addOriginalBlendButton = document.getElementById(
    "add-original-blend-to-cart-btn"
);

addOriginalBlendButton.addEventListener("click", async function () {

    if (!createdBlendId) {
        alert("Please create your perfume first.");
        return;
    }

    const token = localStorage.getItem("ayraToken");

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    const selectedSize = document.querySelector(
        'input[name="perfume-size"]:checked'
    )?.value;
    if (!selectedSize) {
        alert("Please select a size.");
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
                    customBlendId: createdBlendId,
                    customBlendSize: selectedSize,
                    quantity: 1
                })
            }
        );

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            alert(data.message || "Could not add perfume to cart.");
            return;
        }

        alert("Your original perfume has been added to your cart!");
        window.location.href = "cart.html";

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the server.");
    }
});
// Send Modification Request to Perfume Expert
const sendToExpertButton = document.getElementById("send-to-expert-btn");

sendToExpertButton.addEventListener("click", async function () {
    if (!createdBlendId) {
        alert("Please create your perfume first.");
        return;
    }

    const token = localStorage.getItem("ayraToken");
    const notes = document.getElementById("expert-modification-notes").value.trim();

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    if (!notes) {
        alert("Please describe the modifications you want.");
        return;
    }

    try {
        const response = await fetch(
            `https://localhost:7286/api/custom-blends/${createdBlendId}/request-revision`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    notes: notes
                })
            }
        );

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            alert(data.message || "Could not send your request.");
            return;
        }

        alert("Your modification request has been sent to the perfume expert!");
        sendToExpertButton.disabled = true;

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the server.");
    }
});
// Load Expert Review Result for Customer
let approvedBlendId = null;

async function loadExpertReviewResult() {
    const token = localStorage.getItem("ayraToken");

    if (!token) return;

    try {
        const response = await fetch(
            "https://localhost:7286/api/custom-blends",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) return;

        const blends = await response.json();

        const reviewedBlend = blends.find(
            blend =>
                blend.status === "ExpertAdjusted" ||
                blend.status === "ApprovedByCustomer"
        );
        console.log("Expert Review Data:", reviewedBlend);
        if (!reviewedBlend) return;

        approvedBlendId = reviewedBlend.id;

        document.getElementById("expert-review-result").style.display = "block";

        document.getElementById("reviewed-perfume-name").textContent =
            reviewedBlend.name;

        document.getElementById("reviewed-expert-notes").textContent =
            reviewedBlend.expertNotes || "No expert notes.";

        const selectedSize = document.querySelector(
            'input[name="perfume-size"]:checked'
        )?.value;

        const expertPrice = selectedSize === "30 ml"
            ? reviewedBlend.expertPrice30Ml
            : selectedSize === "50 ml"
                ? reviewedBlend.expertPrice50Ml
                : selectedSize === "100 ml"
                    ? reviewedBlend.expertPrice100Ml
                    : reviewedBlend.expertPrice;

        document.getElementById("reviewed-perfume-price").textContent =
            expertPrice;

        const approveButton = document.getElementById(
            "approve-expert-blend-btn"
        );

        const addApprovedButton = document.getElementById(
            "add-approved-blend-to-cart-btn"
        );

        const isApproved = reviewedBlend.status === "ApprovedByCustomer";

        document.getElementById("reviewed-perfume-status").textContent =
            isApproved
                ? "Approved by Customer"
                : "Expert Adjusted - Waiting for Your Approval";

        approveButton.style.display = isApproved ? "none" : "inline-block";
        approveButton.disabled = isApproved;

        addApprovedButton.style.display = isApproved ? "inline-block" : "none";

        approveButton.onclick = async function () {
            try {
                const approveResponse = await fetch(
                    `https://localhost:7286/api/custom-blends/${reviewedBlend.id}/approve`,
                    {
                        method: "POST",
                        headers: {
                            "Authorization": "Bearer " + token
                        }
                    }
                );

                const result = await approveResponse.json().catch(() => ({}));

                if (!approveResponse.ok) {
                    alert(result.message || "Could not approve the perfume.");
                    return;
                }

                document.getElementById("reviewed-perfume-status").textContent =
                    "Approved by Customer";

                approveButton.style.display = "none";
                approveButton.disabled = true;

                addApprovedButton.style.display = "inline-block";

                alert("Your perfume has been approved successfully!");

            } catch (error) {
                console.error(error);
                alert("Cannot connect to the server.");
            }
        };

        addApprovedButton.onclick = async function () {
            const selectedSize = document.getElementById("approved-blend-size")?.value;
            console.log("Selected Size:", selectedSize);
            if (!selectedSize) {
                alert("Please select a size.");
                return;
            }

            try {
                const cartResponse = await fetch(
                    "https://localhost:7286/api/cart/items",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": "Bearer " + token
                        },
                        body: JSON.stringify({
                            customBlendId: approvedBlendId,
                            customBlendSize: selectedSize,
                            quantity: 1
                        })
                    }
                ); const result = await cartResponse.json().catch(() => ({}));

                if (!cartResponse.ok) {
                    alert(result.message || "Could not add perfume to cart.");
                    return;
                }

                alert("Your approved perfume has been added to your cart!");
                window.location.href = "cart.html";

            } catch (error) {
                console.error(error);
                alert("Cannot connect to the server.");
            }
        };

    } catch (error) {
        console.error("Could not load expert review:", error);
    }
}
// Load result when page opens
loadExpertReviewResult();