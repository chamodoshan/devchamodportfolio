// Builds one interactive scene per app in data.js.
// You enter each app through a papaya: it grows until its inside fills the screen,
// (before the first one, a sentence rides the ribbon and wraps around the fruit)
// then the scene stays in place while you scroll through the features.
// With reduced motion, or on very short screens, it is a simple tap-through instead.
const { createElement: h, useEffect, useRef, useState } = React;
const PIN = "(min-height: 560px) and (prefers-reduced-motion: no-preference)";
const SAYING = "Small apps. One job each. Done well.";
const RIDE = 0.9; // screens of scrolling for the sentence
const OPEN = 0.9; // screens of scrolling to go through the papaya
const RIBBON = "M-2800 -232C-90.75 -232 -44 -187 0 -122C46 -54 110 -34 110 78C110 140 64 194 0 194C-64 194 -110 140 -110 78C-110 -34 -46 -54 0 -122C44 -187 90.75 -232 165 -232L2800 -232";
const RIBBON_OUT = "M0 194C-64 194 -110 140 -110 78C-110 -34 -46 -54 0 -122C44 -187 90.75 -232 165 -232L2800 -232";
const DROP = [[0, -122], [46, -54], [110, -34], [110, 78], [110, 140], [64, 194], [0, 194], [-64, 194], [-110, 140], [-110, 78], [-110, -34], [-46, -54], [0, -122]];
const clamp = (n) => Math.min(1, Math.max(0, n));

function Scene({ app, first }) {
  const root = useRef(null);
  const [step, setStep] = useState(0);
  const count = app.features.length;
  const before = (first ? RIDE : 0) + OPEN;
  const slug = app.page.slice(1);

  useEffect(() => {
    const el = root.current;
    const pin = matchMedia(PIN);
    let queued = false;
    const panel = el.querySelector(".panel");
    const art = el.querySelector(".gate");
    const loop = art.querySelector("g");
    const [under, over] = art.querySelectorAll("textPath");
    let all, out, loopStart, loopLength;
    if (first) {
      const measure = (d) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); return p.getTotalLength(); };
      all = measure(RIBBON);
      out = measure(RIBBON_OUT);
      loopStart = measure("M-2800 -232C-90.75 -232 -44 -187 0 -122");
      loopLength = all - loopStart - measure("M0 -122C44 -187 90.75 -232 165 -232L2800 -232");
      document.fonts.ready.then(() => requestAnimationFrame(update));
    }
    const update = () => {
      queued = false;
      if (!pin.matches) { panel.style.clipPath = ""; return; }
      const box = el.getBoundingClientRect();
      const view = innerHeight, wide = innerWidth;
      if (box.top > view || box.bottom < 0) return;

      // Through the papaya
      const open = clamp((-box.top / view - (before - OPEN)) / OPEN);
      const small = Math.min((view * 0.56 - 84) / 321, wide / 330); // the ribbon stays clear of the header
      const big = Math.max(wide / 105, view / 78) * 1.1;
      const size = small * (big / small) ** (open ** 1.25);
      const x = wide / 2, y = view * (0.56 - 0.06 * open);
      const at = ([a, b]) => (x + a * size).toFixed(1) + " " + (y + (b - 60) * size).toFixed(1);
      const [start, ...rest] = DROP.map(at);
      const curves = [0, 3, 6, 9].map((i) => "C" + rest.slice(i, i + 3).join(" ")).join("");
      panel.style.clipPath = open < 1 ? `path("M${start}${curves}Z")` : "none";
      loop.setAttribute("transform", `translate(${x} ${y}) scale(${size}) translate(0 -60)`);
      art.style.visibility = open < 1 ? "visible" : "hidden";
      el.style.setProperty("--open", open.toFixed(3));

      // The sentence: comes in on the right, ends wrapped around the fruit
      if (first) {
        const ride = clamp((view * 0.6 - box.top) / (view * (0.6 + RIDE)));
        const from = all - 2800 + (wide / 2 / small) * 0.7;
        const to = loopStart + (loopLength - under.getComputedTextLength()) / 2;
        const place = from + (to - from) * ride;
        under.setAttribute("startOffset", place);
        over.setAttribute("startOffset", place - (all - out));
      }

      // Through the features
      const progress = clamp((-box.top - view * before) / (box.height - view * (1 + before))) * count;
      const current = Math.min(count - 1, Math.floor(progress));
      setStep(current);
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    const tilt = (e) => {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty("--tilt-x", (e.clientX / innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--tilt-y", (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    el.addEventListener("pointermove", tilt);
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      el.removeEventListener("pointermove", tilt);
    };
  }, [count, first, before]);

  const go = (i) => {
    if (!matchMedia(PIN).matches) return setStep(i);
    const box = root.current.getBoundingClientRect();
    const start = box.top + scrollY;
    scrollTo({ top: start + innerHeight * before + ((i + 0.3) / count) * (box.height - innerHeight * (1 + before)), behavior: "smooth" });
  };
  const place = (i) => (i === step ? "is-on" : i < step ? "is-past" : "is-next");

  return h("article", {
    ref: root, className: "scene", "aria-label": app.name,
    style: { "--count": count, "--gate": before, "--app": app.color, "--app-deep": app.colorDeep },
  },
    first && h("div", { className: "gate-title" }, h("p", null, SAYING), h("h2", null, "Our apps")),
    h("div", { className: "stage" },
      h("p", { className: "gate-name", "aria-hidden": true }, app.name),
      h("div", { className: "panel" },
        h("img", { className: "gate-icon", src: app.icon, alt: "" }),
        h("div", { className: "scene-copy" },
          h("div", { className: "scene-head" },
            h("img", { src: app.icon, alt: "", width: 72, height: 72, style: { viewTransitionName: slug + "-icon" } }),
            h("div", null, h("h3", null, app.name), h("span", { className: "pill" }, app.status))
          ),
          h("p", { className: "scene-tagline" }, app.tagline),
          h("ol", { className: "steps" }, app.features.map((f, i) =>
            h("li", { key: f.title, className: place(i) },
              h("button", { type: "button", onClick: () => go(i), "aria-current": i === step ? "step" : undefined }, f.title),
              h("div", { className: "step-text", "data-title": f.title }, h("p", null, f.text))
            )
          )),
          h("a", { className: "btn btn-light", href: app.page }, "Explore " + app.name)
        ),
        h("div", { className: "scene-phone" },
          h("div", { className: "phone" },
            h("div", { className: "phone-screen" }, app.features.map((f, i) =>
              h("img", { key: f.screen, src: f.screen, alt: f.alt, className: place(i), "aria-hidden": i !== step, width: 660, height: 1435, decoding: "async" })
            ))
          ),
          app.features.map((f, i) =>
            h("div", { key: f.title, className: "chips " + place(i), "aria-hidden": true }, f.chips.map((c) => h("span", { key: c }, c)))
          )
        )
      ),
      h("svg", { className: "gate", "aria-hidden": true },
        h("g", null,
          h("path", { className: "gate-line", d: RIBBON, id: slug + "-all" }),
          first && h("text", { dy: 13 }, h("textPath", { href: "#" + slug + "-all" }, SAYING)),
          h("path", { className: "gate-gap", d: "M-14.26 -102.9C-9.38 -108.88 -4.6 -115.2 0 -122C15.84 -145.4 32.04 -166.21 49.74 -183.26" }),
          h("path", { className: "gate-line", d: "M-84.53 -21.2C-61.68 -57.68 -27.6 -81.2 0 -122C26.4 -161 53.79 -192.8 87.52 -212" }),
          first && h("path", { d: RIBBON_OUT, id: slug + "-out" }),
          first && h("text", { dy: 13 }, h("textPath", { href: "#" + slug + "-out" }, SAYING))
        )
      )
    )
  );
}

ReactDOM.createRoot(document.getElementById("app-list")).render(
  window.APPS.map((app, i) => h(Scene, { key: app.page, app, first: i === 0 }))
);
