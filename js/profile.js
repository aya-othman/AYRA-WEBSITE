const profileName = document.getElementById("profile-name");
const profileEmail = document.getElementById("profile-email");
const profilePhone = document.getElementById("profile-phone");
const profileProvince = document.getElementById("profile-province");
const profileAddress = document.getElementById("profile-address");
const editButton = document.getElementById("edit-profile");
const logoutButton = document.getElementById("logout-button");

const token = localStorage.getItem("ayraToken");

if (!token) {
    window.location.href = "login.html";
}

function setFieldsReadOnly(readOnly) {
    profileName.readOnly = readOnly;
    profileEmail.readOnly = true;
    profilePhone.readOnly = readOnly;
    profileProvince.readOnly = false;
    profileAddress.readOnly = false;
}


async function loadProfile() {
    try {
        const response = await fetch("http://localhost:5086/api/profile", {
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
    throw new Error("Failed to load profile");
}

const user = await response.json();

profileName.value = user.fullName || "";
profileEmail.value = user.email || "";
profilePhone.value = user.phone || "";

localStorage.setItem("ayraUser", JSON.stringify(user));

setFieldsReadOnly(true);

    } catch (error) {
    alert("Could not load profile information.");
    console.error(error);
}
}

editButton.addEventListener("click", async function () {
    if (editButton.textContent.includes("Edit Profile")) {
        setFieldsReadOnly(false);
        editButton.textContent = "Save Profile";
        return;
    }

    const fullName = profileName.value.trim();
    const phone = profilePhone.value.trim();

    if (!fullName || !phone) {
        alert("Please enter your full name and phone number.");
        return;
    }

    try {
        const response = await fetch("http://localhost:5086/api/profile", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token            },
    body: JSON.stringify({
        fullName: fullName,
        phone: phone
    })
});

const data = await response.json();

if (!response.ok) {
    alert(data.message || "Could not update profile.");
    return;
}

setFieldsReadOnly(true);
editButton.textContent = "Edit Profile | ÊÚÏíá ÇáãáÝ ÇáÔÎÕí";

await loadProfile();

alert(data.message || "Profile updated successfully!");

    } catch (error) {
    alert("Cannot connect to the server.");
    console.error(error);
}
});

logoutButton.addEventListener("click", function () {
    localStorage.removeItem("ayraToken");
    localStorage.removeItem("ayraUser");
    window.location.href = "login.html";
});

setFieldsReadOnly(true);
loadProfile();
const saveAddressButton = document.getElementById("save-address");

async function loadAddress() {
    try {
        const response = await fetch("http://localhost:5086/api/profile/addresses", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            throw new Error("Failed to load addresses");
        }

        const addresses = await response.json();
        const address = addresses.find(x => x.isDefault) || addresses[0];

        if (address) {
            profileProvince.value = address.city || "";
            profileAddress.value = address.details || "";
        }

    } catch (error) {
        console.error(error);
    }
}

saveAddressButton.addEventListener("click", async function () {
    const city = profileProvince.value.trim();
    const details = profileAddress.value.trim();
    const phone = profilePhone.value.trim();

    if (!city || !details||!phone) {
    alert("Please enter your province, address and phone number.");
    return;
}

try {
    const getResponse = await fetch("http://localhost:5086/api/profile/addresses", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    if (!getResponse.ok) {
        throw new Error("Could not check saved addresses");
    }

    const addresses = await getResponse.json();
    const existingAddress = addresses.find(x => x.isDefault) || addresses[0];

    const addressData = {
        label: "Home",
        city: city,
        area: "",
        street: "",
        details: details,
        phone: phone,
        isDefault: true
    };

    const response = await fetch(
        existingAddress
            ? ` http ://localhost:5086/api/profile/addresses/${existingAddress.id} `
                : "http://localhost:5086/api/profile/addresses",
    {
        method: existingAddress ? "PUT" : "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(addressData)
    }
        );

    if (!response.ok) {
        throw new Error("Address could not be saved");
    }

    alert("Address saved successfully!");

    await loadAddress();

} catch (error) {
    alert("Could not save address.");
    console.error(error);
}
});

loadAddress();