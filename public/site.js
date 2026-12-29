// Scroll and entrance effects shared by all pages. Content is fully visible without them.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const $$ = (q) => [...document.querySelectorAll(q)];
  if (calm) document.documentElement.classList.remove("js");

  // Draw a ribbon from 0 to 1. Fruit appears as the ribbon passes it.
  const draw = (svg, p) => {
    svg.querySelector(".line").style.strokeDashoffset = 1 - p;
    svg.querySelectorAll("[data-at]").forEach((g) => g.classList.toggle("in", p >= +g.dataset.at));
  };

  // Entrances
  if (!calm) {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
    }), { rootMargin: "0px 0px -12% 0px" });
    $$("[data-reveal]").forEach((el) => seen.observe(el));
  }

  // The sentence that rides the ribbon. It is drawn twice: once under the crossing, once over it.
  const ride = document.querySelector(".ride");
  let moveText = () => {};
  if (ride && !calm) {
    const svg = ride.querySelector("svg");
    const [under, over] = ride.querySelectorAll("textPath");
    const all = ride.querySelector("#ride-all");
    const total = all.getTotalLength();
    const out = total - ride.querySelector("#ride-out").getTotalLength();
    moveText = () => {
      const box = ride.getBoundingClientRect();
      if (box.top > innerHeight || box.bottom < 0) return;
      const half = innerWidth / 2 / svg.getScreenCTM().a;
      const p = clamp((innerHeight * 0.5 - box.top) / (box.height - innerHeight * 0.5));
      const from = total - 2800 + half * 0.75;           // first word just coming in on the right
      const to = 2800 - half * 0.1 - under.getComputedTextLength(); // last word on the left
      const at = from + (to - from) * p;
      under.setAttribute("startOffset", at);
      over.setAttribute("startOffset", at - out);
    };
    document.fonts.ready.then(moveText);
  }

  // Hero: draw on load, seeds follow the pointer
  const hero = document.querySelector(".hero");
  const heroRibbon = document.querySelector(".hero .ribbon");
  if (hero && !calm) {
    const start = performance.now();
    const frame = (now) => {
      const t = clamp((now - start) / 2200);
      draw(heroRibbon, t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      hero.style.setProperty("--look-x", ((e.clientX / innerWidth - 0.7) * 26).toFixed(1) + "px");
      hero.style.setProperty("--look-y", ((e.clientY / innerHeight - 0.5) * 26).toFixed(1) + "px");
    });
  }

  // Tap a papaya and its seeds jump
  if (!calm) $$(".fruit").forEach((fruit) => fruit.addEventListener("click", () => {
    fruit.querySelectorAll(".seeds path").forEach((seed, i) => {
      const x = (Math.random() - 0.5) * 260, y = -170 - Math.random() * 130;
      const home = seed.getAttribute("transform").replace(/translate\((\S+) (\S+)\) rotate\((\S+)\)/, "translate($1px, $2px) rotate($3deg)");
      seed.animate([
        { transform: home },
        { transform: `translate(${x}px, ${y}px) rotate(${x * 2}deg)`, easing: "ease-in", offset: 0.45 },
        { transform: home },
      ], { duration: 900 + i * 90, easing: "cubic-bezier(.2, .8, .4, 1)" });
    });
  }));

  // Effects tied to scroll position
  const closing = document.querySelector(".closing .ribbon");
  const fan = document.querySelector(".fan");
  let queued = false;
  const update = () => {
    queued = false;
    const view = innerHeight;
    if (hero) hero.style.setProperty("--leave", clamp(scrollY / hero.offsetHeight).toFixed(3));
    moveText();
    if (closing) {
      const box = closing.getBoundingClientRect();
      const room = Math.min(view * 0.75, document.documentElement.scrollHeight - (box.top + scrollY));
      draw(closing, clamp((view - box.top) / room));
    }
    if (fan) fan.style.setProperty("--spread", clamp((view - fan.getBoundingClientRect().top) / (view * 0.7)).toFixed(3));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  if (!calm) {
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    addEventListener("load", queue);
  }
})();
