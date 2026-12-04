const API_URL = "https://localhost:7286/api/expert/blends";

const requestList = document.getElementById("expert-requests-list");
const pendingCount = document.getElementById("pending-count");
const reviewedCount = document.getElementById("reviewed-count");

const statusNames = {
    3: "Waiting for Expert",
    4: "Under Review",
    5: "Expert Adjusted"
};

function getStatus(status) {
    return typeof status === "number"
        ? statusNames[status] || "Unknown"
        : status;
}

async function apiRequest(url, method = "GET", body = null) {
    const token = localStorage.getItem("ayraToken");

    const options = {
        method: method,
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        }
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            "Error " + response.status + " | URL: " + url +
            " | " + JSON.stringify(data)
        );
    }

    return data;
}
// Load real customer requests
async function loadExpertRequests() {
    try {
        requestList.textContent = "Loading requests...";

        const data = await apiRequest(API_URL);

        requestList.innerHTML = "";

        let pending = 0;
        let reviewed = 0;

        data.forEach(item => {
            const blend = item.blend;
            const status = getStatus(blend.status);

            if (status === "WaitingForExpert" ||
                status === "UnderReview" ||
                status === "Waiting for Expert" ||
                status === "Under Review") {
                pending++;
            }

            if (status === "ExpertAdjusted" ||
                status === "Expert Adjusted") {
                reviewed++;
            }

            createRequestCard(item);
        });

        pendingCount.textContent = pending;
        reviewedCount.textContent = reviewed;

        if (data.length === 0) {
            requestList.textContent = "No modification requests found.";
        }

    } catch (error) {
        console.error(error);
        requestList.textContent = error.message;
    }
}

// Create request card
function createRequestCard(item) {
    const blend = item.blend;
    const status = getStatus(blend.status);

    const card = document.createElement("div");
    card.className = "expert-request-card";

    const header = document.createElement("div");
    header.className = "request-header";

    const title = document.createElement("h3");
    title.textContent = "Modification Request #" + blend.id;

    const statusElement = document.createElement("span");
    statusElement.className = "request-status";
    statusElement.textContent = status;

    header.append(title, statusElement);

    const details = document.createElement("div");
    details.className = "request-details";

    const preference = blend.preferenceText || "";
    const marker = "ØáÈ ÊÚÏíá:";
    const markerIndex = preference.lastIndexOf(marker);

    const customerNotes = markerIndex >= 0
        ? preference.substring(0, markerIndex).trim()
        : preference;

    const requestedModification = markerIndex >= 0
        ? preference.substring(markerIndex + marker.length).trim()
        : "No modification details.";

    const ingredients = (blend.ingredients || [])
        .map(x => ` ${x.nameEn || x.nameAr} ${x.percentage} %`)
        .join(" - ");

    addDetail(details, "Customer Name:", item.customer || "Unknown");
    addDetail(details, "Perfume Name:", blend.name || "Custom Perfume");
    addDetail(details, "Current Composition:", ingredients || "Not available");
    addDetail(details, "Requested Modification:", requestedModification);
    addDetail(details, "Customer Notes:", customerNotes || "No additional notes.");

    card.append(header, details);

    if (status === "WaitingForExpert" ||
        status === "UnderReview" ||
        status === "Waiting for Expert" ||
        status === "Under Review") {
            const actions = document.createElement("div");
        actions.className = "request-actions";

        const reviewButton = document.createElement("button");
        reviewButton.type = "button";
        reviewButton.textContent = "Review & Adjust";

        reviewButton.addEventListener("click", () => reviewBlend(blend));

        actions.appendChild(reviewButton);
        card.appendChild(actions);

    } else if (status === "ExpertAdjusted" ||
        status === "Expert Adjusted") {

        const message = document.createElement("p");
        message.textContent = "Reviewed - Waiting for customer approval.";
        card.appendChild(message);
    }

    requestList.appendChild(card);
}

function addDetail(container, label, value) {
    const paragraph = document.createElement("p");

    const strong = document.createElement("strong");
    strong.textContent = label + " ";

    const span = document.createElement("span");
    span.textContent = value;

    paragraph.append(strong, span);
    container.appendChild(paragraph);
}

// Expert reviews and adjusts a blend
async function reviewBlend(blend) {
    const notes = prompt("Enter your expert notes:");

    if (notes === null || !notes.trim()) {
        return;
    }

    const price30 = Number(prompt("Enter price for 30 ml:"));
    if (!Number.isFinite(price30) || price30 <= 0) {
        alert("Please enter a valid price for 30 ml.");
        return;
    }

    const price50 = Number(prompt("Enter price for 50 ml:"));
    if (!Number.isFinite(price50) || price50 <= 0) {
        alert("Please enter a valid price for 50 ml.");
        return;
    }

    const price100 = Number(prompt("Enter price for 100 ml:"));
    if (!Number.isFinite(price100) || price100 <= 0) {
        alert("Please enter a valid price for 100 ml.");
        return;
    }

    try {
        await apiRequest(
            "https://localhost:7286/api/expert/blends/" + blend.id + "/review",
            "PUT",
            {
                notes: notes.trim(),
                price: price30,
                price30Ml: price30,
                price50Ml: price50,
                price100Ml: price100,
                ingredients: []
            }
        );

        alert("The perfume has been reviewed successfully.");
        loadExpertRequests();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}
// Load requests when page opens
loadExpertRequests();
