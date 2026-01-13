document.getElementById("year").textContent = new Date().getFullYear();
const progress = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop;
  const height = doc.scrollHeight - doc.clientHeight;
  const percent = (scrollTop / height) * 100;
  progress.style.width = percent + "%";
});
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");
function setActiveLink() {
  let current = "story";
  sections.forEach(section => {
    const top = section.offsetTop - 180;
    const height = section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < top + height) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
  });
}
window.addEventListener("scroll", setActiveLink);
setActiveLink();
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));
const typedText = document.getElementById("typedText");
const words = ["Web Developer", "UI Thinker", "Problem Solver"];
let w = 0, c = 0, del = false;
function typeLoop() {
  const word = words[w];
  if (!del) {
    typedText.textContent = word.slice(0, c++);
    if (c > word.length + 6) del = true;
  } else {
    typedText.textContent = word.slice(0, c--);
    if (c === 0) {
      del = false;
      w = (w + 1) % words.length;
    }
  }
  setTimeout(typeLoop, del ? 45 : 70);
}
typeLoop();
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) backTop.classList.add("show");
  else backTop.classList.remove("show");
});
backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.style.color = "#475569";
  msg.textContent = "Sending...";
  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim(),
  };
  try {
    const res = await fetch("http://127.0.0.1:5000/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.success) {
      msg.style.color = "#16a34a";
      msg.textContent = data.message;
      form.reset();
    } else {
      msg.style.color = "red";
      msg.textContent = data.message;
    }
  } catch (err) {
    msg.style.color = "red";
    msg.textContent = "❌ Backend not running / connection error!";
  }
  setTimeout(() => (msg.textContent = ""), 4000);
});
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const modalImg = document.getElementById("modalImg");
document.querySelectorAll(".cert-card").forEach(card => {
  card.addEventListener("click", () => {
    modalImg.src = card.dataset.img;
    modal.classList.add("show");
  });
});
closeModal.addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});