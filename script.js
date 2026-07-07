const eventDate = new Date("2027-02-15T10:00:00+05:30").getTime();

const countdownParts = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

function pad(value, size = 2) {
  return String(value).padStart(size, "0");
}

function updateCountdown() {
  const distance = eventDate - Date.now();

  if (distance <= 0) {
    countdownParts.days.textContent = "000";
    countdownParts.hours.textContent = "00";
    countdownParts.minutes.textContent = "00";
    countdownParts.seconds.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  countdownParts.days.textContent = pad(days, 3);
  countdownParts.hours.textContent = pad(hours);
  countdownParts.minutes.textContent = pad(minutes);
  countdownParts.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const registrationForm = document.getElementById("registration-form");
const formStatus = document.getElementById("form-status");

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Thank you. Your registration details have been received.";
  registrationForm.reset();
});
