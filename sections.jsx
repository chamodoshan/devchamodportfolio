// sections.jsx — Nav, Hero, Apps grid, Featured, Stats, CTA, Footer

const { useState, useEffect, useRef, useMemo } = React;

// ─────────────────────────────────────────────────────────────────
// Scroll reveal hook — adds .is-in to elements with .reveal
// ─────────────────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.is-in)");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

// ─────────────────────────────────────────────────────────────────
// Nav
// ─────────────────────────────────────────────────────────────────
const NAV_PAGES = [
  { id: "apps", label: "apps" },
  { id: "privacy", label: "privacy policy" },
  { id: "terms", label: "terms & conditions" },
  { id: "contact", label: "contact" },
];

function Nav({ onAdd, page, isAdmin, onLogoTripleClick }) {
  const [scrolled, setScrolled] = useState(false);
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogoClick = () => {
    clickCountRef.current += 1;
    clearTimeout(clickTimerRef.current);
    clickTimerRef.current = setTimeout(() => { clickCountRef.current = 0; }, 600);
    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      onLogoTripleClick();
    }
  };

  return (
    <nav className={"nav " + (scrolled ? "scrolled" : "")}>
      <div className="nav-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            onClick={handleLogoClick}
            style={{
              width: 28, height: 28, borderRadius: 6,
              background: "var(--fg)", color: "var(--bg)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 18, fontWeight: 500,
              cursor: "default", userSelect: "none",
            }}>s</div>
          <div className="mono" style={{ fontSize: 13, letterSpacing: "0.02em" }}>studio<span style={{ color: "var(--accent)" }}>.</span></div>
        </div>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {NAV_PAGES.map((p) => (
            <a
              key={p.id}
              className="link"
              href={"#" + p.id}
              style={page === p.id ? { color: "var(--fg)" } : {}}
            >
              {p.label}
            </a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {isAdmin && (
            <button className="btn btn-ghost mono" onClick={onAdd} title="Add or edit apps"
                    style={{ fontSize: 12, letterSpacing: "0.04em" }}>
              <span style={{ fontSize: 14, lineHeight: 1 }}>＋</span> add app
            </button>
          )}
          <a className="btn btn-primary" href="#contact">
            get in touch <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────────────────────────
function Hero({ apps, onScrollTo, tagline }) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Cursor spotlight
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const liveCount = apps.filter((a) => a.status === "Live").length;
  const inProg = apps.length - liveCount;

  const heroWords = ["Small", "apps,", "sharp", "ideas,"];

  return (
    <section ref={ref} style={{ position: "relative", minHeight: "100vh", paddingTop: 120, paddingBottom: 64, overflow: "hidden" }}>
      <div className="aurora a"></div>
      <div className="aurora b"></div>
      <div className="aurora c"></div>
      <div className="aurora d"></div>
      <div className="spotlight"></div>

      <div className="container">
        <div className={"reveal " + (mounted ? "is-in" : "")} style={{ marginBottom: 36 }}>
          <span className="eyebrow">portfolio · 2026 edition</span>
        </div>

        <h1 style={{
          fontSize: "clamp(48px, 8.5vw, 132px)",
          lineHeight: 0.92,
          margin: 0, fontWeight: 500,
          letterSpacing: "-0.04em",
          maxWidth: "16ch",
        }}>
          {heroWords.map((w, i) => (
            <span key={i} className={"split-word " + (mounted ? "is-in" : "")} style={{ marginRight: "0.25em" }}>
              <span style={{ transitionDelay: `${0.1 + i * 0.08}s` }}>{w}</span>
            </span>
          ))}
          <br />
          <span className={"split-word italic " + (mounted ? "is-in" : "")}>
            <span className="serif-it" style={{ transitionDelay: `0.5s`, color: "var(--accent)" }}>shipped</span>
          </span>{" "}
          <span className={"split-word " + (mounted ? "is-in" : "")}>
            <span style={{ transitionDelay: `0.58s` }}>quietly.</span>
          </span>
        </h1>

        <div className="reveal" data-delay="3" style={{
          marginTop: 40, display: "grid", gridTemplateColumns: "1fr auto", gap: 48, alignItems: "end",
        }}>
          <p style={{
            fontSize: 18, lineHeight: 1.5, color: "var(--fg-2)",
            maxWidth: 520, margin: 0,
          }}>
            {tagline || "An indie studio of one, designing and building small, opinionated software for people who want their tools to feel hand-made."}
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-primary" onClick={() => onScrollTo("apps")}>
              browse the catalog <span className="arrow">↓</span>
            </button>
            <button className="btn" onClick={() => onScrollTo("featured")}>
              latest release
            </button>
          </div>
        </div>

        {/* Hero ticker rail */}
        <div className="reveal" data-delay="4" style={{
          marginTop: 96, display: "grid",
          gridTemplateColumns: "auto 1fr auto auto",
          alignItems: "center", gap: 24,
          paddingTop: 18, borderTop: "1px solid var(--line-soft)",
        }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span className="dot green"></span>
            <span className="mono" style={{ fontSize: 11, color: "var(--fg-2)", letterSpacing: "0.08em" }}>
              {liveCount} LIVE · {inProg} IN PROGRESS
            </span>
          </div>
          <HeroMarquee apps={apps} />
          <span className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em" }}>scroll</span>
          <ScrollHint />
        </div>
      </div>
    </section>
  );
}

function HeroMarquee({ apps }) {
  const items = useMemo(() => {
    const base = apps.map((a) => `${a.name} — ${a.category}`);
    while (base.length < 8) base.push(...base);
    return base;
  }, [apps]);
  return (
    <div className="marquee" style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" }}>
      <div className="marquee-track">
        {[...items, ...items].map((s, i) => (
          <span key={i} className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
            <span style={{ color: "var(--accent)", marginRight: 12 }}>※</span> {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ScrollHint() {
  return (
    <div style={{
      width: 18, height: 28, border: "1px solid var(--fg-3)", borderRadius: 999,
      position: "relative",
    }}>
      <span style={{
        position: "absolute", top: 6, left: "50%", marginLeft: -1,
        width: 2, height: 6, background: "var(--accent)", borderRadius: 1,
        animation: "scrollDot 1.6s ease-in-out infinite",
      }}></span>
      <style>{`@keyframes scrollDot { 0%,100% { transform: translateY(0); opacity: 1; } 50% { transform: translateY(8px); opacity: 0.3; } }`}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Apps Grid
// ─────────────────────────────────────────────────────────────────
function AppsGrid({ apps, onSelect, onAdd, layout, isAdmin }) {
  return (
    <section id="apps" style={{ position: "relative", padding: "120px 0 80px" }}>
      <div className="container">
        <div className="reveal" style={{
          display: "flex", justifyContent: "space-between", alignItems: "end",
          marginBottom: 56, gap: 24, flexWrap: "wrap",
        }}>
          <div>
            <span className="eyebrow">catalog · {apps.length} releases</span>
            <h2 style={{
              fontSize: "clamp(36px, 5vw, 68px)", letterSpacing: "-0.03em",
              lineHeight: 1.0, margin: "20px 0 0", fontWeight: 500, maxWidth: "14ch",
            }}>
              Everything <span className="serif-it" style={{ color: "var(--accent)" }}>built</span> &amp; in the oven.
            </h2>
          </div>
          {isAdmin && (
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-ghost mono" onClick={onAdd} style={{ fontSize: 12, letterSpacing: "0.04em" }}>
                <span style={{ fontSize: 14 }}>＋</span> add an app
              </button>
            </div>
          )}
        </div>

        <div className="reveal" data-delay="1" style={{
          display: "grid",
          gridTemplateColumns: layout === "wide"
            ? "repeat(2, 1fr)"
            : "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 0,
          border: "1px solid var(--line-soft)",
        }}>
          {apps.map((a, i) => (
            <AppCard key={a.id} app={a} idx={i} onClick={() => onSelect(a.id)} layout={layout} />
          ))}
          {isAdmin && <AddTile onClick={onAdd} />}
        </div>
      </div>
    </section>
  );
}

function AppCard({ app, idx, onClick, layout }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  };

  return (
    <div
      ref={ref}
      className="app-card"
      data-tint={idx % 6}
      onPointerMove={onMove}
      onClick={onClick}
      style={{
        cursor: "pointer",
        padding: layout === "wide" ? "36px 36px 32px" : "28px 28px 24px",
        minHeight: layout === "wide" ? 320 : 280,
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        borderRight: "1px solid var(--line-soft)",
        borderBottom: "1px solid var(--line-soft)",
        borderTop: "3px solid " + app.accent,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        {app.icon ? (
          <img src={app.icon} alt="" style={{
            width: 56, height: 56, borderRadius: 14, objectFit: "cover",
            border: "1px solid var(--line-soft)",
          }} />
        ) : (
          <div className="glyph" style={{ color: app.accent, borderColor: app.accent + "55" }}>
            {app.glyph || app.name?.[0] || "•"}
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" }}>
          <span className="mono" style={{ fontSize: 10, color: "var(--fg-3)", letterSpacing: "0.1em" }}>
            {String(idx + 1).padStart(2, "0")} / {app.year}
          </span>
          <span className="pill">
            <span className="dot" style={{ background: app.status === "Live" ? "oklch(0.78 0.15 145)" : app.accent }}></span>
            {app.status}
          </span>
          {(() => {
            const rating = app.metrics?.find((m) => m.k === "rating")?.v;
            return rating && rating !== "—" ? (
              <span className="pill"><span style={{ color: "var(--accent-5)" }}>★</span> {rating}</span>
            ) : null;
          })()}
        </div>
      </div>

      <div style={{ marginTop: 36 }}>
        <h3 style={{
          fontSize: layout === "wide" ? 36 : 28, letterSpacing: "-0.02em",
          margin: "0 0 10px", fontWeight: 500,
        }}>
          {app.name}
        </h3>
        <p style={{ color: "var(--fg-2)", margin: 0, lineHeight: 1.5, fontSize: 14 }}>
          {app.tagline}
        </p>
        <div style={{
          marginTop: 24, paddingTop: 18,
          borderTop: "1px dashed var(--line-soft)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <span className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.06em" }}>
            {app.category} · {app.platforms?.join(" / ")}
          </span>
          <span className="mono" style={{ fontSize: 11, color: "var(--accent)" }}>view →</span>
        </div>
      </div>
    </div>
  );
}

function AddTile({ onClick }) {
  return (
    <button onClick={onClick} style={{
      cursor: "pointer", border: 0, background: "transparent", color: "var(--fg-3)",
      borderRight: "1px solid var(--line-soft)", borderBottom: "1px solid var(--line-soft)",
      padding: 28, minHeight: 280, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 14,
      transition: "color .25s ease, background .25s ease",
    }}
    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--fg)"; e.currentTarget.style.background = "var(--surface)"; }}
    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--fg-3)"; e.currentTarget.style.background = "transparent"; }}>
      <div style={{
        width: 56, height: 56, borderRadius: 999, border: "1px dashed var(--line)",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 200,
      }}>+</div>
      <span className="mono" style={{ fontSize: 11, letterSpacing: "0.08em" }}>NEW APP</span>
      <span style={{ fontSize: 13, color: "var(--fg-3)", textAlign: "center", maxWidth: 200 }}>
        Add a new project to the catalog
      </span>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────
// Featured (deep-dive)
// ─────────────────────────────────────────────────────────────────
function Featured({ apps, selectedId, onSelect, onEdit, isAdmin }) {
  const app = apps.find((a) => a.id === selectedId) || apps[0];
  if (!app) return null;

  return (
    <section id="featured" style={{ padding: "100px 0", position: "relative" }}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: 56, display: "flex", justifyContent: "space-between", alignItems: "end", gap: 24, flexWrap: "wrap" }}>
          <div>
            <span className="eyebrow">showcase · pick one</span>
            <h2 style={{
              fontSize: "clamp(36px, 5vw, 68px)", letterSpacing: "-0.03em",
              lineHeight: 1.0, margin: "20px 0 0", fontWeight: 500, maxWidth: "16ch",
            }}>
              Take a closer <span className="serif-it" style={{ color: "var(--accent)" }}>look</span>.
            </h2>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {apps.map((a) => (
              <button
                key={a.id}
                onClick={() => onSelect(a.id)}
                className="mono"
                style={{
                  padding: "8px 12px", fontSize: 11, letterSpacing: "0.06em",
                  border: "1px solid " + (a.id === app.id ? "var(--accent)" : "var(--line-soft)"),
                  background: a.id === app.id ? "var(--accent-dim)" : "transparent",
                  color: a.id === app.id ? "var(--accent)" : "var(--fg-2)",
                  cursor: "pointer", transition: "all .2s ease", borderRadius: 999,
                }}
              >
                {a.name}
              </button>
            ))}
          </div>
        </div>

        <div className="reveal" data-delay="1" key={app.id} style={{
          display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 64, alignItems: "start",
        }}>
          {/* Left: visual */}
          <div style={{ position: "relative" }}>
            <div className="ph" style={{
              aspectRatio: "4 / 5", width: "100%",
              position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", inset: 20, border: "1px solid " + app.accent + "55",
                display: "flex", flexDirection: "column",
              }}>
                <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line-soft)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    {[0,1,2].map((i) => <span key={i} style={{ width: 10, height: 10, borderRadius: 999, background: "var(--line)" }}></span>)}
                  </div>
                  <span className="mono" style={{ fontSize: 10, letterSpacing: "0.1em", color: "var(--fg-3)" }}>
                    {app.name.toLowerCase()}.app
                  </span>
                  <div style={{ width: 40 }}></div>
                </div>
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 18, padding: 24 }}>
                  {app.icon ? (
                    <img src={app.icon} alt="" style={{
                      width: 96, height: 96, borderRadius: 22, objectFit: "cover",
                      border: "1px solid " + app.accent + "66",
                    }} />
                  ) : (
                    <div style={{
                      width: 96, height: 96, border: "1px solid " + app.accent + "66",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 64, color: app.accent,
                    }}>
                      {app.glyph || app.name[0]}
                    </div>
                  )}
                  <span className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.12em", textAlign: "center" }}>
                    [ product screenshot ]
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
              <span className="mono" style={{ fontSize: 10, color: "var(--fg-3)", letterSpacing: "0.1em" }}>
                FIG.01 — {app.name.toUpperCase()} HOME
              </span>
              <span className="mono" style={{ fontSize: 10, color: "var(--fg-3)", letterSpacing: "0.1em" }}>
                v{app.metrics?.find(m => m.k === "version")?.v || "—"}
              </span>
            </div>
          </div>

          {/* Right: details */}
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
              <span className="pill"><span className="dot" style={{ background: app.status === "Live" ? "oklch(0.78 0.15 145)" : app.accent }}></span>{app.status}</span>
              <span className="pill">{app.category}</span>
              <span className="pill">{app.year}</span>
            </div>
            <h3 style={{
              fontSize: "clamp(40px, 5vw, 72px)", letterSpacing: "-0.03em",
              lineHeight: 0.96, margin: "0 0 18px", fontWeight: 500,
            }}>
              {app.name}
            </h3>
            <p style={{ fontSize: 20, lineHeight: 1.5, color: "var(--fg-2)", margin: "0 0 24px" }}>
              <span className="serif-it" style={{ color: "var(--accent)" }}>"</span>{app.tagline}<span className="serif-it" style={{ color: "var(--accent)" }}>"</span>
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--fg-2)", margin: "0 0 28px", maxWidth: 540 }}>
              {app.description}
            </p>

            {/* Features */}
            {app.features?.length > 0 && (
              <div style={{ marginBottom: 28 }}>
                <span className="eyebrow" style={{ marginBottom: 14, display: "inline-flex" }}>what's inside</span>
                <ul style={{ listStyle: "none", padding: 0, margin: "14px 0 0", display: "flex", flexDirection: "column" }}>
                  {app.features.map((f, i) => (
                    <li key={i} style={{
                      padding: "14px 0", display: "flex", alignItems: "center", gap: 14,
                      borderTop: i === 0 ? "1px solid var(--line-soft)" : "none",
                      borderBottom: "1px solid var(--line-soft)",
                    }}>
                      <span className="mono" style={{ fontSize: 10, color: "var(--fg-3)", letterSpacing: "0.1em", width: 24 }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span style={{ fontSize: 15 }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Metrics row */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
              border: "1px solid var(--line-soft)", marginBottom: 28,
            }}>
              {app.metrics?.map((m, i) => (
                <div key={i} style={{
                  padding: 18,
                  borderRight: i < (app.metrics.length - 1) ? "1px solid var(--line-soft)" : "none",
                }}>
                  <div style={{ fontSize: 28, letterSpacing: "-0.02em", fontWeight: 500 }}>{m.v}</div>
                  <div className="mono" style={{ fontSize: 10, color: "var(--fg-3)", letterSpacing: "0.12em", marginTop: 4, textTransform: "uppercase" }}>{m.k}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href={app.link || "#"}>
                visit {app.name.toLowerCase()} <span className="arrow">→</span>
              </a>
              {isAdmin && (
                <button className="btn" onClick={() => onEdit(app.id)}>
                  edit details
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// Contact
// ─────────────────────────────────────────────────────────────────
function Contact({ onAdd, isAdmin }) {
  return (
    <section id="contact" style={{ padding: "160px 0 80px", position: "relative", minHeight: "100vh" }}>
      <div className="container">
        <div className="reveal is-in" style={{
          border: "1px solid var(--line-soft)",
          padding: "80px 64px",
          background:
            "linear-gradient(135deg, oklch(0.24 0.06 32) 0%, oklch(0.25 0.05 85) 35%, oklch(0.23 0.05 195) 70%, oklch(0.24 0.06 290) 100%)",
          position: "relative", overflow: "hidden",
        }}>
          <div className="aurora a" style={{ opacity: 0.25, top: -80, left: "30%" }}></div>
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 48, alignItems: "end" }}>
            <div>
              <span className="eyebrow">work together</span>
              <h2 style={{
                fontSize: "clamp(40px, 6vw, 88px)", letterSpacing: "-0.03em",
                lineHeight: 1.04, margin: "20px 0 32px", fontWeight: 500, maxWidth: "14ch",
              }}>
                Building something <br />
                <span className="serif-it" style={{ color: "var(--accent)" }}>worth caring about?</span>
              </h2>
              <p style={{ fontSize: 17, lineHeight: 1.5, color: "var(--fg-2)", maxWidth: 480, margin: 0 }}>
                I take on one or two outside collaborations a year — design, prototyping, or sparring on direction. Send me a note.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a className="btn btn-primary" href="mailto:hello@studio.dev" style={{ justifyContent: "center", padding: "16px 22px" }}>
                hello@studio.dev <span className="arrow">→</span>
              </a>
              {isAdmin && (
                <button className="btn" onClick={onAdd} style={{ justifyContent: "center" }}>
                  + add your own app
                </button>
              )}
              <div style={{ display: "flex", gap: 18, marginTop: 12, paddingTop: 16, borderTop: "1px solid var(--line-soft)" }}>
                {["twitter", "github", "rss"].map((s) => (
                  <a key={s} href="#" className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em" }}>{s} →</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// Legal pages (Privacy Policy / Terms & Conditions)
// ─────────────────────────────────────────────────────────────────
function LegalPage({ eyebrow, title, updated, children }) {
  return (
    <section style={{ padding: "160px 0 100px", position: "relative", minHeight: "100vh" }}>
      <div className="container" style={{ maxWidth: 780 }}>
        <div className="reveal is-in">
          <span className="eyebrow">{eyebrow}</span>
          <h1 style={{
            fontSize: "clamp(36px, 5vw, 56px)", letterSpacing: "-0.03em",
            lineHeight: 1.05, margin: "20px 0 12px", fontWeight: 500,
          }}>
            {title}
          </h1>
          <p className="mono" style={{ fontSize: 12, color: "var(--fg-3)", letterSpacing: "0.06em", marginBottom: 48 }}>
            last updated {updated}
          </p>
          <div className="legal-body">{children}</div>
        </div>
      </div>
    </section>
  );
}

function PrivacyPolicy() {
  return (
    <LegalPage eyebrow="legal" title="Privacy Policy" updated="August 10, 2026">
      <p>
        This Privacy Policy describes how Chamod Oshan (“we,” “us,” or “our”) handles information across
        the iOS applications listed on this site (each, an “App”).
      </p>

      <h3>1. Information We Collect</h3>
      <p>
        We do not collect or store any personally identifiable information on our servers. Content and
        settings you create within an App — such as entries, preferences, or saved items — are stored
        locally on your device using standard iOS storage (for example, CoreData, UserDefaults, or the file
        system) and are not transmitted to us, unless that App's own listing states otherwise.
      </p>
      <p>
        <strong>Device &amp; Usage Data.</strong> We do not collect device identifiers, usage analytics, or
        crash reports directly. Any such data collection is governed by Apple's own privacy practices.
      </p>
      <p>
        <strong>Local Notifications.</strong> Some Apps may request permission to send local notifications
        — for reminders, alerts, or timers. These notifications are processed entirely on your device. We
        do not access or store notification content.
      </p>
      <p>
        <strong>Live Activities &amp; Widgets.</strong> Some Apps may use Apple's Live Activities or
        WidgetKit to display information on your Lock Screen, Dynamic Island, or Home Screen. This data is
        processed locally on your device.
      </p>

      <h3>2. Data Storage</h3>
      <p>
        Data created within an App (such as names, content, and settings) is stored locally on your device.
        We have no access to this data. Uninstalling an App permanently removes its locally stored data.
      </p>

      <h3>3. Children's Privacy</h3>
      <p>
        Our Apps are not directed to children under the age of 13. We do not knowingly collect personal
        information from children. If you believe a child has provided personal information through one of
        our Apps, please contact us and we will take steps to remove such information.
      </p>

      <h3>4. Third-Party Services</h3>
      <p>
        Our Apps do not integrate third-party advertising or analytics services, unless explicitly stated
        in that App's own description. Functionality generally runs locally on your device.
      </p>

      <h3>5. Your Rights</h3>
      <p>
        Since we do not collect personal data, there is generally no personal data for us to access,
        correct, or delete on our end.
      </p>

      <h3>6. Changes to This Policy</h3>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be reflected on this page and
        the “Last updated” date above. Continued use of an App after changes constitutes acceptance of the
        revised policy.
      </p>

      <h3>7. Contact Us</h3>
      <p>
        If you have questions about this Privacy Policy, please contact us at{" "}
        <a href="mailto:chamodoshan74@gmail.com" style={{ color: "var(--accent)" }}>chamodoshan74@gmail.com</a>.
      </p>
    </LegalPage>
  );
}

function TermsConditions() {
  return (
    <LegalPage eyebrow="legal" title="Terms & Conditions" updated="August 10, 2026">
      <p>
        Please read these Terms &amp; Conditions (“Terms”) carefully before using any of the applications
        listed on this site (each, an “App”), operated by Chamod Oshan (“we,” “us,” or “our”).
      </p>

      <h3>1. Acceptance of Terms</h3>
      <p>
        By downloading, installing, or using an App, you agree to be bound by these Terms. If you do not
        agree to these Terms, do not use that App.
      </p>

      <h3>2. License</h3>
      <p>
        We grant you a limited, non-exclusive, non-transferable, revocable license to use each App for your
        personal, non-commercial purposes, subject to these Terms and Apple's App Store Terms of Service.
      </p>

      <h3>3. Permitted Use</h3>
      <p>You agree to use our Apps only for lawful purposes. You must not:</p>
      <ul>
        <li>Attempt to reverse-engineer, decompile, or disassemble any App</li>
        <li>Use an App in any way that could damage, disable, or impair it</li>
        <li>Attempt to gain unauthorized access to any part of an App</li>
        <li>Use an App for any commercial purpose without our prior written consent</li>
      </ul>

      <h3>4. Intellectual Property</h3>
      <p>
        Each App, including all content, features, and functionality, is owned by us and protected by
        applicable intellectual property laws. You must not reproduce, distribute, or create derivative
        works from an App without our express written permission.
      </p>

      <h3>5. Disclaimer of Warranties</h3>
      <p>
        Our Apps are provided on an “AS IS” and “AS AVAILABLE” basis without warranties of any kind, either
        express or implied. We do not warrant that an App will be uninterrupted, error-free, or free of
        viruses or other harmful components.
      </p>

      <h3>6. Limitation of Liability</h3>
      <p>
        To the fullest extent permitted by applicable law, we shall not be liable for any indirect,
        incidental, special, consequential, or punitive damages arising from your use of or inability to
        use an App, even if we have been advised of the possibility of such damages.
      </p>

      <h3>7. Changes to an App</h3>
      <p>
        We reserve the right to modify, suspend, or discontinue any App (or any part thereof) at any time,
        with or without notice. We shall not be liable to you or any third party for any such modification,
        suspension, or discontinuation.
      </p>

      <h3>8. Changes to These Terms</h3>
      <p>
        We may revise these Terms at any time. We will notify you of any material changes by updating the
        “Last updated” date. Your continued use of an App after changes are posted constitutes your
        acceptance of the revised Terms.
      </p>

      <h3>9. Governing Law</h3>
      <p>
        These Terms shall be governed by and construed in accordance with applicable laws, without regard
        to conflict of law principles.
      </p>

      <h3>10. Contact Us</h3>
      <p>
        If you have questions about these Terms, please contact us at{" "}
        <a href="mailto:chamodoshan74@gmail.com" style={{ color: "var(--accent)" }}>chamodoshan74@gmail.com</a>.
      </p>
    </LegalPage>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "32px 0 48px", position: "relative" }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em" }}>
          © 2026 studio · made with care · no cookies, no trackers
        </span>
        <div style={{ display: "flex", gap: 20 }}>
          <a href="#privacy" className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em" }}>privacy</a>
          <a href="#terms" className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em" }}>terms</a>
          <a href="#contact" className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em" }}>contact</a>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  Nav, Hero, AppsGrid, Featured, Contact, PrivacyPolicy, TermsConditions, Footer, useScrollReveal, useRef,
});
