
const PORTFOLIO_EMAIL = "your-email@example.com";

const GITHUB_URL = "https://github.com/your-username";

const LINKEDIN_URL = "https://www.linkedin.com/in/your-username/";

document.getElementById("year").textContent =
    new Date().getFullYear();

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    const open = navLinks.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", String(open));

    menuBtn.textContent = open ? "×" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});

const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("portfolio-theme") === "light") {

    document.body.classList.add("light");

    themeToggle.textContent = "☾";

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const lightMode = document.body.classList.contains("light");

    localStorage.setItem(
        "portfolio-theme",
        lightMode ? "light" : "dark"
    );

    themeToggle.textContent = lightMode ? "☾" : "☼";

});

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});

const topLink = document.getElementById("topLink");

window.addEventListener("scroll", () => {

    topLink.classList.toggle("show", window.scrollY > 500);

});
const sections = [
    ...document.querySelectorAll("main section[id]")
];

const links = [
    ...navLinks.querySelectorAll("a")
];

window.addEventListener("scroll", () => {

    let current = "home";

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 130) {

            current = section.id;

        }

    });

    links.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );

    });

});
document.getElementById("contactForm").addEventListener("submit", event => {

    event.preventDefault();

    if (PORTFOLIO_EMAIL === "your-email@example.com") {

        alert("Please add your real email address in script.js first.");

        return;

    }

    const name = document.getElementById("senderName").value.trim();

    const email = document.getElementById("senderEmail").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    const body = `From: ${name}
Reply email: ${email}

${message}`;


    const mailLink = `mailto:${PORTFOLIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailLink;

});