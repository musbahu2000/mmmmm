// Home page button
const welcomeBtn = document.getElementById("welcomeBtn");

if (welcomeBtn) {
    welcomeBtn.addEventListener("click", () => {
        alert("Welcome to the Musbahu's eplore our facilities and programs.");
    });
}

// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("response").innerHTML =
            `Thank you, ${name}! Your message has been received.`;

        contactForm.reset();
    });
}