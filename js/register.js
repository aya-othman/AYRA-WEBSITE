// Get the registration form
const registerForm = document.getElementById("register-form");

// Get all input fields
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
registerForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Get user information
    const nameValue = fullName.value.trim();
    const emailValue = email.value.trim();
    const phoneValue = phone.value.trim();
    const passwordValue = password.value;
    const confirmPasswordValue = confirmPassword.value;
    // Validate full name
if (nameValue.length < 3) {
    alert("Please enter a valid full name!");
    return;
}

// Validate phone number
const phonePattern = /^\+?[0-9]{9,15}$/;

if (!phonePattern.test(phoneValue)) {
    alert("Please enter a valid phone number!");
    return;
}
    if (passwordValue !== confirmPasswordValue) {
        alert("Passwords do not match!");
        return;
    }
    const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!strongPassword.test(passwordValue)) {
        alert("Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number.");
        return;
    }
try {
    const response = await fetch("http://localhost:5086/api/auth/register", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            fullName: nameValue,
            email: emailValue,
            phone: phoneValue,
            password: passwordValue
        })
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.message || "Registration failed!");
        return;
    }

    alert("Account created successfully!");

} catch (error) {
    alert("Cannot connect to the server!");
}    

});