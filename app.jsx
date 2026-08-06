// app.jsx — root component, wires everything together

const { useState: useStateApp, useEffect: useEffectApp } = React;

// ── Change this to your own password ──────────────────────────────
const ADMIN_PASSWORD = "studio2026";
// ─────────────────────────────────────────────────────────────────

const TWEAK_DEFAULTS = {
  "accent": "oklch(0.68 0.20 32)",
  "layout": "grid",
  "tagline": "An indie studio of one, designing and building small, opinionated software for people who want their tools to feel hand-made."
};

// ── Admin login modal ─────────────────────────────────────────────
function AdminLoginModal({ onSuccess, onClose }) {
  const [pw, setPw] = useStateApp("");
  const [error, setError] = useStateApp(false);
  const [shake, setShake] = useStateApp(false);

  useEffectApp(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = () => {
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem("studio:admin", "1");
      onSuccess();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setPw("");
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "oklch(0.18 0.01 60 / 0.4)", backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      animation: "fade .2s ease",
    }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: "var(--bg-2)", border: "1px solid var(--line)",
        padding: "40px 36px", width: "min(400px, 92vw)",
        animation: shake ? "adminShake .4s ease" : "slideUp .3s cubic-bezier(.2,.7,.2,1)",
      }}>
        <style>{`
          @keyframes slideUp { from { transform: translateY(16px); opacity: 0; } to { transform: none; opacity: 1; } }
          @keyframes adminShake { 0%,100% { transform: translateX(0); } 20%,60% { transform: translateX(-8px); } 40%,80% { transform: translateX(8px); } }
        `}</style>
        <div style={{ marginBottom: 24 }}>
          <span className="eyebrow">admin access</span>
          <h2 style={{ fontSize: 24, letterSpacing: "-0.02em", margin: "10px 0 0", fontWeight: 500 }}>Enter password</h2>
        </div>
        <div className="field" style={{ marginBottom: 8 }}>
          <label>password</label>
          <input
            type="password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(false); }}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            autoFocus
            placeholder="••••••••"
            style={error ? { borderColor: "oklch(0.65 0.20 28)" } : {}}
          />
        </div>
        {error && (
          <p className="mono" style={{ fontSize: 11, color: "oklch(0.65 0.20 28)", margin: "0 0 16px", letterSpacing: "0.06em" }}>
            incorrect password
          </p>
        )}
        <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
          <button className="btn" onClick={onClose} style={{ flex: 1 }}>cancel</button>
          <button className="btn btn-primary" onClick={submit} style={{ flex: 1 }}>
            unlock <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const VALID_PAGES = ["apps", "privacy", "terms", "contact"];

// ── App ───────────────────────────────────────────────────────────
function App() {
  const [apps, setApps] = useStateApp(() => window.loadApps());
  const [selectedId, setSelectedId] = useStateApp(null);
  const [adminOpen, setAdminOpen] = useStateApp(false);
  const [editing, setEditing] = useStateApp(null);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [isAdmin, setIsAdmin] = useStateApp(() => sessionStorage.getItem("studio:admin") === "1");
  const [loginOpen, setLoginOpen] = useStateApp(false);
  const [page, setPage] = useStateApp(() => {
    const h = window.location.hash.replace("#", "");
    return VALID_PAGES.includes(h) ? h : "apps";
  });

  useEffectApp(() => {
    const onHashChange = () => {
      const h = window.location.hash.replace("#", "");
      setPage(VALID_PAGES.includes(h) ? h : "apps");
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffectApp(() => { window.saveApps(apps); }, [apps]);

  useEffectApp(() => {
    if (!selectedId && apps.length) setSelectedId(apps[0].id);
  }, [apps, selectedId]);

  useEffectApp(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
    const dim = t.accent.replace(/\)\s*$/, " / 0.16)");
    document.documentElement.style.setProperty("--accent-dim", dim);
  }, [t.accent]);

  // Secret keyboard shortcut: ⌘⇧A (Mac) or Ctrl+Shift+A
  useEffectApp(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === "A") {
        e.preventDefault();
        if (isAdmin) {
          sessionStorage.removeItem("studio:admin");
          setIsAdmin(false);
        } else {
          setLoginOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isAdmin]);

  useScrollReveal();

  const onAdd = () => { setEditing(window.newAppTemplate()); setAdminOpen(true); };
  const onEdit = (id) => {
    const a = apps.find((x) => x.id === id);
    if (a) { setEditing(a); setAdminOpen(true); }
  };
  const onSave = (form) => {
    setApps((prev) => {
      const idx = prev.findIndex((a) => a.id === form.id);
      if (idx >= 0) {
        const next = [...prev]; next[idx] = form; return next;
      }
      return [form, ...prev];
    });
    setSelectedId(form.id);
  };
  const onDelete = (id) => {
    setApps((prev) => prev.filter((a) => a.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const onSelect = (id) => {
    setSelectedId(id);
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onResetData = () => {
    if (window.confirm("Reset to default catalog? Your custom apps will be removed.")) {
      localStorage.removeItem(window.STORAGE_KEY);
      setApps(window.DEFAULT_APPS);
      setSelectedId(window.DEFAULT_APPS[0].id);
    }
  };

  // Triple-click on logo triggers login (handled via prop)
  const onLogoTripleClick = () => {
    if (!isAdmin) setLoginOpen(true);
  };

  return (
    <>
      <Nav
        onAdd={onAdd}
        page={page}
        isAdmin={isAdmin}
        onLogoTripleClick={onLogoTripleClick}
      />

      {page === "apps" && (
        <>
          <Hero apps={apps} onScrollTo={onScrollTo} tagline={t.tagline} />
          <AppsGrid apps={apps} onSelect={onSelect} onAdd={onAdd} layout={t.layout} isAdmin={isAdmin} />
          <Featured apps={apps} selectedId={selectedId} onSelect={setSelectedId} onEdit={onEdit} isAdmin={isAdmin} />
        </>
      )}
      {page === "privacy" && <PrivacyPolicy />}
      {page === "terms" && <TermsConditions />}
      {page === "contact" && <Contact onAdd={onAdd} isAdmin={isAdmin} />}

      <Footer />

      {isAdmin && (
        <AdminSheet
          open={adminOpen}
          onClose={() => setAdminOpen(false)}
          editing={editing}
          onSave={onSave}
          onDelete={onDelete}
        />
      )}

      {isAdmin && (
        <TweaksPanel>
          <TweakSection label="Theme" />
          <TweakColor
            label="Accent"
            value={t.accent}
            options={[
              "oklch(0.68 0.20 32)",
              "oklch(0.65 0.18 200)",
              "oklch(0.65 0.16 140)",
              "oklch(0.65 0.20 320)",
            ]}
            onChange={(v) => setTweak("accent", v)}
          />
          <TweakSection label="Layout" />
          <TweakRadio
            label="Catalog density"
            value={t.layout}
            options={["grid", "wide"]}
            onChange={(v) => setTweak("layout", v)}
          />
          <TweakSection label="Copy" />
          <TweakText
            label="Hero subline"
            value={t.tagline}
            onChange={(v) => setTweak("tagline", v)}
          />
          <TweakSection label="Data" />
          <TweakButton label="＋ add new app" onClick={onAdd} />
          <TweakButton label="reset to defaults" onClick={onResetData} secondary />
        </TweaksPanel>
      )}

      {/* Admin status badge */}
      {isAdmin && (
        <div style={{
          position: "fixed", bottom: 20, left: 20, zIndex: 90,
          display: "flex", alignItems: "center", gap: 8,
          padding: "8px 14px",
          background: "var(--fg)", color: "var(--bg)",
          borderRadius: 999,
          fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.08em",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "oklch(0.78 0.15 145)", display: "inline-block" }}></span>
          admin mode
          <button onClick={() => { sessionStorage.removeItem("studio:admin"); setIsAdmin(false); }} style={{
            background: "transparent", border: "none", color: "var(--bg)",
            opacity: 0.5, cursor: "pointer", fontSize: 13, padding: "0 0 0 4px",
          }} title="Sign out">✕</button>
        </div>
      )}

      {loginOpen && (
        <AdminLoginModal
          onSuccess={() => { setIsAdmin(true); setLoginOpen(false); }}
          onClose={() => setLoginOpen(false)}
        />
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
