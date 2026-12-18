// 1. Live Date and Time in Footer (Runs on every page)
function updateDateTime() {
  const dateTimeElement = document.getElementById("liveDateTime");
  if (dateTimeElement) {
    const now = new Date();
    dateTimeElement.textContent = now.toLocaleString();
  }
}
updateDateTime();
setInterval(updateDateTime, 1000);

// 2. Functional Filter Buttons (Used on guides.html and crops.html)
document.addEventListener("click", function (e) {
  var btn = e.target.closest(".filter-btn");
  if (!btn) return;

  var f = btn.dataset.filter;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("btn-outline", b !== btn));
  document.querySelectorAll(".filter-card").forEach(c => c.classList.toggle("hidden", f !== "all" && c.dataset.category !== f));
});



// 3. Contact Form Submission (Used on contact.html)
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.classList.remove("hidden");
    contactForm.reset();

    setTimeout(function () {
      formMessage.classList.add("hidden");
    }, 5000);
  });
}
