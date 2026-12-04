// Get chat elements
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-message");
const sendButton = document.getElementById("send-message");
const restartButton = document.getElementById("restart-chat");
// Store customer preferences
const customerPreferences = {
    scents: [],
    intensity: "",
    longevity: ""
};

let recommendationsShown = false;
let recommendationOffset = 0;
let isTyping = false;

// Perfume database
const perfumes = [
    {
        id: "amber-dream",
        name: "Amber Dream",
        image: "assets/images/amber-dream.jpg",
        family: "Oriental",
        scent: "Warm, Sweet and Elegant",
        longevity: "Long Lasting",
        projection: "Moderate",
        price: 30,
        tags: ["oriental", "sweet"]
    },
    {
        id: "mystic-rose",
        name: "Mystic Rose",
        image: "assets/images/mystic-rose.jpg",
        family: "Floral",
        scent: "Soft, Romantic and Fresh",
        longevity: "Long Lasting",
        projection: "Moderate",
        price: 25,
        tags: ["floral", "fresh"]
    },
    {
        id: "velvet-night",
        name: "Velvet Night",
        image: "assets/images/velvet-night.jpg",
        family: "Oriental",
        scent: "Deep, Warm and Intense",
        longevity: "Very Long Lasting",
        projection: "Strong",
        price: 35,
        tags: ["oriental", "strong"]
    },
    {
        id: "silk-blossom",
        name: "Silk Blossom",
        image: "assets/images/silk-blossom.jpg",
        family: "Floral",
        scent: "Fresh, Delicate and Romantic",
        longevity: "Long Lasting",
        projection: "Soft",
        price: 28,
        tags: ["floral", "fresh"]
    },
    {
        id: "amber-wood",
        name: "Amber Wood",
        image: "assets/images/amber-wood.jpg",
        family: "Woody",
        scent: "Warm, Woody and Deep",
        longevity: "Very Long Lasting",
        projection: "Strong",
        price: 40,
        tags: ["woody", "oriental", "strong"]
    },
    {
        id: "white-musk",
        name: "White Musk",
        image: "assets/images/white-musk.jpg",
        family: "Fresh",
        scent: "Clean, Soft and Powdery",
        longevity: "Moderate",
        projection: "Soft",
        price: 25,
        tags: ["fresh", "musk"]
    },
    {
        id: "berry-touch",
        name: "Berry Touch",
        image: "assets/images/berry-touch.jpg",
        family: "Sweet",
        scent: "Fruity, Sweet and Juicy",
        longevity: "Long Lasting",
        projection: "Moderate",
        price: 30,
        tags: ["sweet", "fruity"]
    },
    {
        id: "sandal-mystery",
        name: "Sandal Mystery",
        image: "assets/images/sandal-mystery.jpg",
        family: "Woody",
        scent: "Warm, Creamy and Woody",
        longevity: "Very Long Lasting",
        projection: "Strong",
        price: 38,
        tags: ["woody", "strong"]
    },
    {
        id: "fresh-breeze",
        name: "Fresh Breeze",
        image: "assets/images/fresh-breeze.jpg",
        family: "Fresh",
        scent: "Light, Fresh and Clean",
        longevity: "Moderate",
        projection: "Soft",
        price: 24,
        tags: ["fresh"]
    },
    {
        id: "velvet-amber",
        name: "Velvet Amber",
        image: "assets/images/velvet-amber.jpg",
        family: "Oriental",
        scent: "Sweet, Warm and Luxurious",
        longevity: "Long Lasting",
        projection: "Moderate",
        price: 35,
        tags: ["oriental", "sweet"]
    }
];

// Add a text message to the chat
function addMessage(text, className) {

    const messageDiv = document.createElement("div");
    messageDiv.className = className;

    const messageParagraph = document.createElement("p");
    messageParagraph.dir = "rtl";
    messageParagraph.textContent = text;

    messageDiv.appendChild(messageParagraph);
    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Analyze customer preferences
function analyzePreferences(message) {

    const text = message.toLowerCase();
    const scentTypes = [
        {
            words: ["فانيليا", "فانيلا", "vanilla"],
            name: "الفانيليا"
        },
        {
            words: ["ورد", "زهور", "زهري", "ياسمين", "لافندر", "زهرة", "rose", "jasmine", "lavender"],
            name: "الورد"
        },
        {
            words: ["خشبي", "عود", "خشب", "صندل", "خشب الصندل", "أرز", "sandalwood", "oud", "woody"],
            name: "العود والروائح الخشبية"
        },
        {
            words: ["مسك", "المسك", "musk"],
            name: "المسك"
        },
        {
            words: ["كراميل", "عسل", "شوكولا", "شوكولاتة", "caramel", "honey"],
            name: "الكراميل"
        },
        {
            words: ["فواكه", "فاكهة", "توت", "فراولة", "خوخ", "berries", "fruity"],
            name: "الفواكه"
        }
    ];

scentTypes.forEach(function (scent) {

    scent.words.forEach(function (word) {

        if (text.includes(word) &&
            !customerPreferences.scents.includes(scent.name)) {

            customerPreferences.scents.push(scent.name);

        }

    });

});

if (text.includes("ناعم") ||
    text.includes("خفيف") ||
    text.includes("هادئ")) {

    customerPreferences.intensity = "soft";

} else if (text.includes("قوي") ||
    text.includes("فوّاح") ||
    text.includes("فواح")) {

    customerPreferences.intensity = "strong";

}

if (text.includes("ثابت") ||
    text.includes("ثبات") ||
    text.includes("يدوم")) {

    customerPreferences.longevity = "long";

} else if (text.includes("خفيف") ||
    text.includes("سريع")) {

    customerPreferences.longevity = "moderate";

}
}

// Get matching tags from customer preferences
function getPreferredTags() {

    let tags = [];

    customerPreferences.scents.forEach(function (scent) {

        if (scent === "الورد") {
            tags.push("floral");
        }

        if (scent === "الفانيليا" || scent === "الكراميل") {
            tags.push("sweet");
            tags.push("oriental");
        }

        if (scent === "العود والروائح الخشبية") {
            tags.push("woody");
        }

        if (scent === "المسك") {
            tags.push("musk");
            tags.push("fresh");
        }

        if (scent === "الفواكه") {
            tags.push("fruity");
            tags.push("sweet");
        }

    });

    return tags;
}

// Find the best matching perfumes
function getRecommendedPerfumes() {

    const preferredTags = getPreferredTags();

    const scoredPerfumes = perfumes.map(function (perfume) {

        let score = 0;

        preferredTags.forEach(function (tag) {

            if (perfume.tags.includes(tag)) {
                score += 3;
            }

        });

        if (customerPreferences.intensity === "soft") {

            if (perfume.projection === "Soft") {
                score += 2;
            } else if (perfume.projection === "Moderate") {
                score += 1;
            }

        }

        if (customerPreferences.intensity === "strong") {

            if (perfume.projection === "Strong") {
                score += 2;
            } else if (perfume.projection === "Moderate") {
                score += 1;
            }

        }

        if (customerPreferences.longevity === "long") {

            if (perfume.longevity === "Very Long Lasting") {
                score += 2;
            } else if (perfume.longevity === "Long Lasting") {
                score += 1;
            }

        }

        return {
            perfume: perfume,
            score: score
        };

    });

    scoredPerfumes.sort(function (a, b) {
        return b.score - a.score;
    });

    return scoredPerfumes;
}

// Display perfume recommendation cards
function displayRecommendations() {

    const title = document.createElement("h3");
    title.className = "recommendation-title";
    title.textContent = "عطور اخترناها لتناسب ذوقك 🌸";

    chatBox.appendChild(title);

    const moreButton = document.createElement("button");
    moreButton.id = "more-recommendations";
    moreButton.className = "more-recommendations-btn";
    moreButton.textContent = "عرض عطور أخرى";

    moreButton.addEventListener("click", displayNextRecommendationCards);

    chatBox.appendChild(moreButton);
    
    displayNextRecommendationCards();
    function displayNextRecommendationCards() {

        const recommendations = getRecommendedPerfumes();

        const nextBatch = recommendations.slice(
            recommendationOffset,
            recommendationOffset + 3
        );

        const moreButton = document.getElementById("more-recommendations");

        if (nextBatch.length === 0) {
            moreButton.textContent = "عرضنا جميع العطور 🌸";
            moreButton.disabled = true;
            return;
        }

        nextBatch.forEach(function (item) {

            const perfume = item.perfume;

            const card = document.createElement("div");
            card.className = "recommendation-card";

            const image = document.createElement("img");
            image.src = perfume.image;
            image.alt = perfume.name;

            const name = document.createElement("h3");
            name.textContent = perfume.name;

            const family = document.createElement("p");
            family.textContent = "Fragrance Family: " + perfume.family;

            const scent = document.createElement("p");
            scent.textContent = "Scent: " + perfume.scent;

            const longevity = document.createElement("p");
            longevity.textContent = "Longevity: " + perfume.longevity;

            const projection = document.createElement("p");
            projection.textContent = "Projection: " + perfume.projection;

            const price = document.createElement("p");
            price.textContent = "30ml: $" + perfume.price;

            const detailsLink = document.createElement("a");
            detailsLink.href = "product-details.html?perfume=" + perfume.id;
            detailsLink.textContent = "View Details";
            detailsLink.className = "recommendation-btn";

            card.appendChild(image);
            card.appendChild(name);
            card.appendChild(family);
            card.appendChild(scent);
            card.appendChild(longevity);
            card.appendChild(projection);
            card.appendChild(price);
            card.appendChild(detailsLink);

            chatBox.insertBefore(card, moreButton);

        });

        recommendationOffset += nextBatch.length;

        if (recommendationOffset >= recommendations.length) {
            moreButton.textContent = "عرضنا جميع العطور 🌸";
            moreButton.disabled = true;
        }

        chatBox.scrollTop = chatBox.scrollHeight;
    }
}
// Generate AYRA response
function getAIResponse(message) {

    analyzePreferences(message);

    if (customerPreferences.scents.length === 0) {
        return "خلينا نكتشف ذوقك بالعطور! 🌸 شو الروائح اللي بتحبيها؟ الفانيليا، الورد، المسك، العود، أو روائح تانية؟";
    }

    if (customerPreferences.intensity === "") {
        return "سجلت الروائح اللي بتحبيها: " +
            customerPreferences.scents.join(" و ") +
            ". بتحبي عطرك يكون ناعم وهادئ، ولا قوي وفوّاح؟";
    }

    if (customerPreferences.longevity === "") {
        return "تمام! بتحبي العطر بطابع " +
            (customerPreferences.intensity === "soft" ? "ناعم وهادئ" : "قوي وفوّاح") +
            ". وبالنسبة للثبات، بتفضلي يكون ثابت ويدوم لفترة طويلة؟";
    }

    return "رائع! 🌸 جمعت تفضيلاتك، وهلأ رح أعرضلك العطور الأقرب لذوقك.";
}


// Send customer message
function sendMessage() {

    const messageText = userInput.value.trim();

    if (messageText === "" || isTyping) {
        return;
    }

    isTyping = true;

    sendButton.disabled = true;
    userInput.disabled = true;
    restartButton.disabled = true;

    addMessage(messageText, "user-message");

    userInput.value = "";

    // Show typing indicator
    const typingMessage = document.createElement("div");
    typingMessage.className = "typing-indicator";

    const typingText = document.createElement("p");
    typingText.textContent = "AYRA تكتب...";

    typingMessage.appendChild(typingText);
    chatBox.appendChild(typingMessage);

    chatBox.scrollTop = chatBox.scrollHeight;

    // Send message to AYRA AI Backend
    (async function () {

        try {
            typingText.textContent = "AYRA تفكر...";

            const token = localStorage.getItem("ayraToken");

            if (!token) {
                throw new Error("يرجى تسجيل الدخول أولاً.");
            }

            const sessionId =
                Number(localStorage.getItem("ayraAssistantSessionId")) || null;

            const response = await fetch(
                "https://localhost:7286/api/assistant/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        message: messageText,
                        sessionId: sessionId
                    })
                }
            );
            if (!response.ok) {
                const errorDetails = await response.text();

                throw new Error(
                    "خطأ من السيرفر: " + response.status + " - " + errorDetails
                );
            }

            const data = await response.json();

            if (data.sessionId) {
                localStorage.setItem(
                    "ayraAssistantSessionId",
                    data.sessionId
                );
            }

            let answer = data.answer || "ما قدرت أفهم طلبك، جربي صياغته بطريقة تانية.";

            if (data.products && data.products.length > 0) {
                answer += "\n\n";

                data.products.forEach(function (product) {
                    answer += "🌸 " + product.name +
                        " - " + product.price + "\n";

                    if (product.reason) {
                        answer += product.reason + "\n";
                    }
                });
            }

            addMessage(answer, "ai-message");

        } catch (error) {

            addMessage(
                error.message || "تعذر الاتصال بالمساعد الذكي.",
                "ai-message"
            );

        } finally {

            typingMessage.remove();

            isTyping = false;

            sendButton.disabled = false;
            userInput.disabled = false;
            restartButton.disabled = false;

            userInput.focus();
        }

    })();

}
// Restart conversation
function restartConversation() {
    // Start a completely new backend session
    localStorage.removeItem("ayraAssistantSessionId");

    // Clear previous messages and recommendations
    chatBox.innerHTML = "";

    // Reset customer preferences
    customerPreferences.scents = [];
    customerPreferences.intensity = "";
    customerPreferences.longevity = "";

    // Reset recommendation settings
    recommendationsShown = false;
    recommendationOffset = 0;

    // Clear input
    userInput.value = "";

    // Restore welcome message
    addMessage(
        "أهلاً وسهلاً بكِ في AYRA 🌸 أنا مساعدكِ الذكي وخبيركِ الخاص في عالم العطور. يسعدني مساعدتكِ في اكتشاف العطر الذي يناسب ذوقكِ وشخصيتكِ. أخبريني عن الروائح التي تحبينها، مثل الفانيليا أو الورد أو العطور الخشبية، وسأساعدكِ في العثور على عطركِ المثالي.",
        "ai-message"
    );
}

// New Chat button
restartButton.addEventListener("click", restartConversation);
// Send button click
sendButton.addEventListener("click", sendMessage);

// Send message using Enter key
userInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});