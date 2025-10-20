document.getElementById("year").textContent = new Date().getFullYear();

const nav = document.getElementById("mainNav");
const onScroll = () => {
  if (window.scrollY > 10) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");
};
onScroll();
window.addEventListener("scroll", onScroll);

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute("id");
    const link = document.querySelector(`.navbar .nav-link[href="#${id}"]`);
    if (!link) return;
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
}, { rootMargin: "-50% 0px -40% 0px", threshold: 0.01 });

sections.forEach(sec => observer.observe(sec));

document.querySelectorAll('.navbar .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const collapse = document.getElementById('navContent');
    if (collapse.classList.contains('show')) {
      new bootstrap.Collapse(collapse).hide();
    }
  });
});


(() => {
  const form = document.querySelector(".needs-validation");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
    }
    form.classList.add("was-validated");
  });
})();

/* Tarjetas */
const skills = [
  { img: "./assets/images/html5.svg", title: "HTML5", desc: "Semántica, accesibilidad y SEO on-page." },
  { img: "./assets/images/css3.svg",  title: "CSS3",  desc: "Responsive con Flexbox/Grid, animaciones." },
  { img: "./assets/images/javascript.svg", title: "JavaScript", desc: "DOM, eventos, fetch básico, ES6+." },
  { img: "./assets/images/bootstrap.svg",  title: "Bootstrap",  desc: "Grid system, componentes y utilidades." },
];

const projects = [
  {
    img: "./assets/images/proyecto1.jpg",
    title: "ERP avanzado",
    desc: "Diseño e interacción rápido y sencillo",
    demo: "#", code: "#"
  },
  {
    img: "./assets/images/proyecto2.jpg",
    title: "Aplicación móvil",
    desc: "Diseño e interacción rápido y sencillo",
    demo: "#", code: "#"
  },
  {
    img: "./assets/images/proyecto3.jpg",
    title: "Jueguito",
    desc: "Diseño e interacción rápido y sencillo",
    demo: "#", code: "#"
  },
];

function renderCards(containerId, items, tpl){
  const el = document.getElementById(containerId);
  if (!el) { console.error("No existe #"+containerId); return; }
  el.innerHTML = items.map(tpl).join("");
}

const skillTpl = s => `
  <div class="col-12 col-md-6 col-lg-3">
    <div class="card h-100 card-soft text-center">
      <div class="card-body">
        <img class="skill-logo" src="${s.img}" alt="Icono de ${s.title}">
        <h4 class="mt-3">${s.title}</h4>
        <p class="mb-0">${s.desc}</p>
      </div>
    </div>
  </div>`;

const projectTpl = p => `
  <div class="col-12 col-md-6 col-lg-4">
    <article class="card h-100 card-soft card-project">
      <img class="card-img-top" src="${p.img}" alt="Captura de ${p.title}">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${p.title}</h5>
        <p class="card-text flex-grow-1">${p.desc}</p>
        <div class="d-flex gap-2">
          <a href="${p.demo}" class="btn btn-primary w-50" target="_blank" rel="noopener">Demo</a>
          <a href="${p.code}" class="btn btn-outline-secondary w-50" target="_blank" rel="noopener">Código</a>
        </div>
      </div>
    </article>
  </div>`;

/* ====== Pintar ====== */
renderCards("skillsGrid", skills, skillTpl);
renderCards("projectsGrid", projects, projectTpl);
console.log("Tarjetas de skills y proyectos renderizadas ✅");

