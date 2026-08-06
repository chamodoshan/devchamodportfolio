// admin.jsx — Add/Edit App side sheet + delete

const { useState: useStateA, useEffect: useEffectA } = React;

function AdminSheet({ open, onClose, editing, onSave, onDelete }) {
  const [form, setForm] = useStateA(null);

  useEffectA(() => {
    if (open && editing) {
      setForm(JSON.parse(JSON.stringify(editing)));
    } else if (!open) {
      setTimeout(() => setForm(null), 400);
    }
  }, [open, editing]);

  useEffectA(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !form) return null;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setPlatforms = (txt) => set("platforms", txt.split(",").map((s) => s.trim()).filter(Boolean));
  const setFeatures = (txt) => set("features", txt.split("\n").map((s) => s.trim()).filter(Boolean));
  const setMetric = (i, k, v) => {
    const next = [...form.metrics];
    next[i] = { ...next[i], [k]: v };
    set("metrics", next);
  };

  const isNew = !editing.name && !editing.tagline;
  const valid = form.name?.trim().length > 0;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <span className="eyebrow">{isNew ? "add app" : "edit app"}</span>
            <h2 style={{ fontSize: 28, letterSpacing: "-0.02em", margin: "10px 0 0", fontWeight: 500 }}>
              {isNew ? "New release" : form.name || "Untitled"}
            </h2>
          </div>
          <button className="btn btn-ghost" onClick={onClose} title="Close (Esc)"
                  style={{ fontSize: 18, padding: "8px 12px" }}>✕</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 110px", gap: 14 }}>
          <div className="field">
            <label>name</label>
            <input type="text" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Lumen" autoFocus />
          </div>
          <div className="field">
            <label>glyph</label>
            <input type="text" maxLength={2} value={form.glyph} onChange={(e) => set("glyph", e.target.value)} placeholder="L" />
          </div>
        </div>

        <div className="field">
          <label>tagline</label>
          <input type="text" value={form.tagline} onChange={(e) => set("tagline", e.target.value)} placeholder="A focus timer that respects your rhythm." />
        </div>

        <div className="field">
          <label>description</label>
          <textarea value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="The story of this app, in one paragraph." />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          <div className="field">
            <label>category</label>
            <select value={form.category} onChange={(e) => set("category", e.target.value)}>
              {["Productivity", "Notes", "Security", "Journal", "Developer", "Health", "Creative", "Finance", "Other"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>status</label>
            <select value={form.status} onChange={(e) => set("status", e.target.value)}>
              {["Live", "Beta", "In progress", "Sunset"].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="field">
            <label>year</label>
            <input type="number" value={form.year} onChange={(e) => set("year", parseInt(e.target.value) || 0)} />
          </div>
        </div>

        <div className="field">
          <label>platforms (comma-separated)</label>
          <input type="text" value={form.platforms?.join(", ")} onChange={(e) => setPlatforms(e.target.value)} placeholder="macOS, iOS, Web" />
        </div>

        <div className="field">
          <label>accent color (oklch / hex)</label>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <input style={{ flex: 1 }} type="text" value={form.accent} onChange={(e) => set("accent", e.target.value)} placeholder="oklch(0.78 0.16 38)" />
            <div style={{ width: 40, height: 40, background: form.accent, border: "1px solid var(--line)", borderRadius: 6 }}></div>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
            {[
              "oklch(0.65 0.20 32)", "oklch(0.65 0.18 200)", "oklch(0.62 0.21 28)",
              "oklch(0.65 0.16 140)", "oklch(0.70 0.17 80)", "oklch(0.65 0.20 320)",
            ].map((c) => (
              <button key={c} onClick={() => set("accent", c)} style={{
                width: 22, height: 22, background: c, border: form.accent === c ? "2px solid var(--fg)" : "1px solid var(--line)",
                borderRadius: 999, cursor: "pointer", padding: 0,
              }}></button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>link / url</label>
          <input type="text" value={form.link} onChange={(e) => set("link", e.target.value)} placeholder="https://..." />
        </div>

        <div className="field">
          <label>features (one per line)</label>
          <textarea value={form.features?.join("\n")} onChange={(e) => setFeatures(e.target.value)}
                    placeholder={"Adaptive Pomodoro intervals\nCalendar-aware scheduling\n..."} />
        </div>

        <div className="field">
          <label>metrics</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {form.metrics?.map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 8 }}>
                <input style={{ width: "45%" }} type="text" value={m.k} onChange={(e) => setMetric(i, "k", e.target.value)} placeholder="users" />
                <input style={{ flex: 1 }} type="text" value={m.v} onChange={(e) => setMetric(i, "v", e.target.value)} placeholder="24.1k" />
              </div>
            ))}
          </div>
        </div>

        <hr className="hr" style={{ margin: "24px 0" }} />

        <div style={{ display: "flex", gap: 10, justifyContent: "space-between", alignItems: "center" }}>
          <div>
            {!isNew && (
              <button className="btn" onClick={() => {
                if (window.confirm(`Delete "${form.name}"? This can't be undone.`)) {
                  onDelete(form.id); onClose();
                }
              }} style={{ color: "oklch(0.78 0.16 28)", borderColor: "oklch(0.78 0.16 28 / 0.4)" }}>
                delete
              </button>
            )}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn" onClick={onClose}>cancel</button>
            <button
              className="btn btn-primary"
              onClick={() => { if (valid) { onSave(form); onClose(); } }}
              style={{ opacity: valid ? 1 : 0.4, pointerEvents: valid ? "auto" : "none" }}
            >
              {isNew ? "publish" : "save"} <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AdminSheet });
