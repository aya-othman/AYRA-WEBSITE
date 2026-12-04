// Default AYRA Perfumes

const defaultPerfumes = [

    {
        id: 1,
        name: "Amber Dream",
        type: "oriental",
        description: "A warm and elegant fragrance with rich amber notes.",
        price: 45,
        image: "assets/images/amber-dream.jpg",
        slug: "amber-dream"
    },

    {
        id: 2,
        name: "Mystic Rose",
        type: "floral",
        description: "A soft floral fragrance with beautiful rose notes.",
        price: 40,
        image: "assets/images/mystic-rose.jpg",
        slug: "mystic-rose"
    },

    {
        id: 3,
        name: "Velvet Night",
        type: "oriental",
        description: "A mysterious and elegant fragrance for evening occasions.",
        price: 55,
        image: "assets/images/velvet-night.jpg",
        slug: "velvet-night"
    },

    {
        id: 4,
        name: "Silk Blossom",
        type: "floral",
        description: "A delicate floral fragrance with a fresh and feminine touch.",
        price: 42,
        image: "assets/images/silk-blossom.jpg",
        slug: "silk-blossom"
    },

    {
        id: 5,
        name: "Amber Wood",
        type: "woody",
        description: "A rich woody fragrance with warm and deep notes.",
        price: 60,
        image: "assets/images/amber-wood.jpg",
        slug: "amber-wood"
    },

    {
        id: 6,
        name: "White Musk",
        type: "fresh",
        description: "A clean and soft fragrance with gentle musk notes.",
        price: 38,
        image: "assets/images/white-musk.jpg",
        slug: "white-musk"
    },

    {
        id: 7,
        name: "Berry Touch",
        type: "sweet",
        description: "A sweet and fruity fragrance with delicious berry notes.",
        price: 44,
        image: "assets/images/berry-touch.jpg",
        slug: "berry-touch"
    },

    {
        id: 8,
        name: "Sandal Mystery",
        type: "woody",
        description: "A warm and mysterious fragrance with sandalwood notes.",
        price: 58,
        image: "assets/images/sandal-mystery.jpg",
        slug: "sandal-mystery"
    },

    {
        id: 9,
        name: "Fresh Breeze",
        type: "fresh",
        description: "A refreshing fragrance that gives you a clean feeling.",
        price: 35,
        image: "assets/images/fresh-breeze.jpg",
        slug: "fresh-breeze"
    },

    {
        id: 10,
        name: "Velvet Amber",
        type: "oriental",
        description: "An elegant fragrance with rich and warm amber notes.",
        price: 52,
        image: "assets/images/velvet-amber.jpg",
        slug: "velvet-amber"
    }

];

// Initialize perfumes storage only once
if (!localStorage.getItem("ayraPerfumes")) {

    localStorage.setItem(
        "ayraPerfumes",
        JSON.stringify(defaultPerfumes)
    );

}

// Get perfumes
function getAyraPerfumes() {

    return JSON.parse(localStorage.getItem("ayraPerfumes")) || [];

}

// Save perfumes
function saveAyraPerfumes(perfumes) {

    localStorage.setItem(
        "ayraPerfumes",
        JSON.stringify(perfumes)
    );

}