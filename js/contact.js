// Get the contact form
const contactForm = document.getElementById("contact-form");

// Listen for form submission
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get user information
    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;
    const message = document.getElementById("contact-message").value;

    // Display success message
    alert("Thank you " + name + "! Your message has been received.");

    // Clear the form
    contactForm.reset();

});