/* ==========================================================
   Joshua Chinedu Nweke — Portfolio script
   Content rendering, navigation, animations and the
   EmailJS API integration for the contact form.
   ========================================================== */

/* ============ Content data ============ */
const EMAIL = "joshuanweke089@gmail.com";
const ROLES = ["Frontend Web Developer", "Responsive Design Specialist", "Clean UI Builder"];

const ICONS = {
  eye: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',
  html: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v8l4.5-4.5"/><path d="M14 10V2"/><path d="M14 14h6"/><path d="M14 10h6"/><path d="M4 2v16.5A2.5 2.5 0 0 0 6.5 21H10"/><path d="M10 2h4"/></svg>',
  css: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.751 0 5.563-2.585 5.563-5.395 0-4.685-4.5-9-10-9Z"/></svg>',
  js: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>',
  responsive: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
  flexbox: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/></svg>',
  grid: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>',
  code: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  smartphone: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
  layout: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
  wrench: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
};

const SKILLS = [
  { n: "Attention to Detail", i: "eye" },
  { n: "HTML5", i: "html" },
  { n: "CSS3", i: "css" },
  { n: "JavaScript", i: "js" },
  { n: "Responsive Web Design", i: "responsive" },
  { n: "CSS Flexbox", i: "flexbox" },
  { n: "CSS Grid", i: "grid" },
  { n: "Frontend Development", i: "code" },
];

// ============ PROJECT LINKS ============
const PROJECTS = [
  {
    t: "Personal Portfolio Website",
    d: "A personal portfolio showcasing professional background, skills, projects, and contact information.",
    ph: "01",
    cls: "ph-1",
    href: "student/portfolio website.html"
  },

  {
    t: "School Website",
    d: "A school website featuring navigation, school information, featured classes, and a student-friendly interface.",
    ph: "02",
    cls: "ph-2",
    href: "student/school website.html"
  },

  {
    t: "Student Login & Attendance System",
    d: "A student-focused interface featuring a login page and a separate attendance page.",
    ph: "03",
    cls: "ph-3",
    href: "student/student login and attendance.html"
  },

  {
    t: "Business Website",
    d: "A modern business website designed to present services and help customers contact the business.",
    ph: "04",
    cls: "ph-4",
    href: "student/business website .html"
  }
];

const SERVICES = [
  { t: "Responsive Website Development", d: "Building websites that adapt to mobile phones, tablets, and desktops.", i: "smartphone" },
  { t: "Frontend Development", d: "Creating structured, visually appealing website interfaces.", i: "code" },
  { t: "Landing Page Design & Development", d: "Building focused pages for businesses, products, and services.", i: "layout" },
  { t: "Website Improvements", d: "Improving layout consistency, usability, and responsive behavior on existing websites.", i: "wrench" },
];

const WHY = [
  "Attention to detail",
  "Commitment to responsive layouts",
  "Clear and professional communication",
  "Focus on user-friendly interfaces",
  "Willingness to learn and improve",
  "Work that matches agreed requirements",
];

/* ============ Render sections ============ */
document.getElementById("skillsGrid").innerHTML = SKILLS.map((s) => `
  <div class="skill">
    <div class="icon-tile">${ICONS[s.i]}</div>
    <p>${s.n}</p>
  </div>`).join("");

document.getElementById("projectsGrid").innerHTML = PROJECTS.map((project) => `
  <article class="project">

    <div class="project-img ${project.cls}">
      <span class="ph">${project.ph}</span>
    </div>

    <div class="project-body">
      <h3>${project.t}</h3>

      <p>${project.d}</p>

      <div class="tags">
        <span class="tag">HTML</span>
        <span class="tag">CSS</span>
        <span class="tag">JavaScript</span>
      </div>

      <a class="project-link" href="${project.href}">
        View Project

        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>

      </a>
    </div>

  </article>
`).join("");

document.getElementById("servicesGrid").innerHTML = SERVICES.map((s) => `
  <div class="service">
    <div class="icon-tile" style="width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:var(--primary-soft)">${ICONS[s.i]}</div>
    <h3>${s.t}</h3>
    <p>${s.d}</p>
  </div>`).join("");

document.getElementById("whyList").innerHTML = WHY.map((w, i) => `
  <li class="why-item"><span class="n">${String(i + 1).padStart(2, "0")}</span><span>${w}</span></li>`).join("");

document.getElementById("year").textContent = new Date().getFullYear();

/* ============ Mobile menu ============ */
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const iconOpen = document.getElementById("iconOpen");
const iconClose = document.getElementById("iconClose");
menuBtn.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  iconOpen.style.display = open ? "none" : "block";
  iconClose.style.display = open ? "block" : "none";
});
mobileMenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    iconOpen.style.display = "block";
    iconClose.style.display = "none";
  })
);

/* ============ Rotating role ============ */
let roleIndex = 0;
const roleText = document.getElementById("roleText");
setInterval(() => {
  roleIndex = (roleIndex + 1) % ROLES.length;
  roleText.style.animation = "none";
  void roleText.offsetWidth; /* restart animation */
  roleText.style.animation = "fadeUp 0.5s ease";
  roleText.textContent = ROLES[roleIndex];
}, 2600);

/* ============ Reveal on scroll ============ */
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ==========================================================
   Contact form → EmailJS API
   Sends every submission to joshuanweke089@gmail.com.
   To use different EmailJS credentials, replace the three
   values below (find them in your EmailJS dashboard).
   ========================================================== */
const SERVICE_ID = "service_ysv6g0q";
const TEMPLATE_ID = "template_uf6sleq";
const PUBLIC_KEY = "wXRMUwSkHnn-xG59o";

const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const msgOk = document.getElementById("msgOk");
const msgFail = document.getElementById("msgFail");

function setError(id, show) {
  document.getElementById("err-" + id).classList.toggle("show", show);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msgOk.classList.remove("ok");
  msgFail.classList.remove("fail");

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const type = form.type.value.trim();
  const message = form.message.value.trim();

  let valid = true;
  if (!name) { setError("name", true); valid = false; } else setError("name", false);
  if (!/^\S+@\S+\.\S+$/.test(email)) { setError("email", true); valid = false; } else setError("email", false);
  if (!type) { setError("type", true); valid = false; } else setError("type", false);
  if (message.length < 10) { setError("message", true); valid = false; } else setError("message", false);
  if (!valid) return;

  submitBtn.disabled = true;
  submitBtn.firstChild.textContent = "Sending... ";

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      name, from_name: name, email, from_email: email, reply_to: email,
      project_type: type, title: type, message, to_email: EMAIL,
    }, { publicKey: PUBLIC_KEY });
    msgOk.classList.add("ok");
    form.reset();
  } catch (err) {
    console.error("EmailJS error", err);
    msgFail.classList.add("fail");
  } finally {
    submitBtn.disabled = false;
    submitBtn.firstChild.textContent = "Send Message ";
  }
});
