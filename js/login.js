const loginForm = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value;

    if (!emailValue || !passwordValue) {
        alert("Please enter your email and password.");
        return;
    }

    try {
        const response = await fetch("https://localhost:7286/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: emailValue,
                password: passwordValue
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Login failed!");
            return;
        }

        localStorage.setItem("ayraToken", data.token);
        localStorage.setItem("ayraUser", JSON.stringify(data.user));

        alert("Login successful!");

        window.location.href = "profile.html";

    } catch (error) {
        alert("Cannot connect to the server!");
    }
});