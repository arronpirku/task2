const root = document.documentElement;
const reveals = document.querySelectorAll(".reveal");

function updateScrollVars() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  root.style.setProperty("--scroll", scrollTop.toFixed(2));
  root.style.setProperty("--scroll-progress", progress.toFixed(2));
  root.style.setProperty("--scroll", progress.toFixed(2));
}

window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

    root.style.setProperty("--scroll", scrollTop);
    document.querySelector(".progress").style.width = `${progress}%`;
  },
  { passive: true }
);

window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;

  root.style.setProperty("--mx", x.toFixed(3));
  root.style.setProperty("--my", y.toFixed(3));
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.16
  }
);

reveals.forEach((el) => observer.observe(el));

window.dispatchEvent(new Event("scroll"));