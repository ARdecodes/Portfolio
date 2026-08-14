const cursor = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
reveals.forEach(el => observer.observe(el));

const heroArt = document.querySelector(".hero-art");
window.addEventListener("scroll", () => {
  if (!heroArt) return;
  const y = Math.min(window.scrollY * 0.12, 70);
  heroArt.style.transform = `translateY(${y}px)`;
});

const form = document.getElementById("contactForm");
const confirmation = document.getElementById("confirmation");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim() || "there";
  confirmation.textContent = `✓ Thanks, ${name}! Your message has been received.`;
  confirmation.classList.add("show");
  form.reset();
  setTimeout(() => confirmation.classList.remove("show"), 6000);
});

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".project-link").forEach(button => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.project;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
function hideModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
closeModal.addEventListener("click", hideModal);
modal.addEventListener("click", e => { if (e.target === modal) hideModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") hideModal(); });

// Gentle magnetic movement for bubble buttons.
document.querySelectorAll(".bubble-btn").forEach(btn => {
  btn.addEventListener("pointermove", e => {
    const r = btn.getBoundingClientRect();
    btn.style.transform = `translate(${(e.clientX-r.left-r.width/2)*0.08}px, ${(e.clientY-r.top-r.height/2)*0.08}px)`;
  });
  btn.addEventListener("pointerleave", () => btn.style.transform = "");
});
