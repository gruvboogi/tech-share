const slides = Array.from(document.querySelectorAll(".deck > .slide"));
const controls = document.querySelector(".deck-controls");
const previous = document.querySelector("#deck-prev");
const next = document.querySelector("#deck-next");
const position = document.querySelector("#deck-position");

if (slides.length && controls && previous && next && position) {
  let current = 0;

  function showSlide(index) {
    current = index;
    slides.forEach((slide, offset) => {
      slide.hidden = offset !== current;
    });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    position.textContent = `${current + 1} / ${slides.length}`;
  }

  function readHash() {
    const index = slides.findIndex((slide) => `#${slide.id}` === location.hash);
    showSlide(Math.max(0, index));
  }

  function goTo(index) {
    if (index < 0 || index >= slides.length || index === current) return;
    history.pushState(null, "", `#${slides[index].id}`);
    showSlide(index);
    const heading = slides[index].querySelector("h1, h2");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  previous.addEventListener("click", () => goTo(current - 1));
  next.addEventListener("click", () => goTo(current + 1));
  window.addEventListener("hashchange", readHash);
  window.addEventListener("popstate", readHash);
  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest("input, textarea, select, [contenteditable]")) return;

    const indices = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: slides.length - 1
    };
    if (!Object.hasOwn(indices, event.key)) return;
    event.preventDefault();
    goTo(indices[event.key]);
  });

  readHash();
  document.body.classList.add("deck-ready");
  controls.hidden = false;
}
