// Mobile Menu
const menuBtn = document.querySelector("#menu-btn");
const navLinks = document.querySelector("#nav-links");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// View Projects Button



// Contact Form
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector("textarea").value;

    const subject = `Portfolio Contact from ${name}`;

    const body = `Name: ${name}
Email: ${email}

Message:
${message}`;

    const mailtoLink =
        `mailto:mdasifbara786@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
});

// Dark Mode
const darkModeButton = document.querySelector("#dark-mode");

darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});
