// Renders the app list from data.js.
const h = React.createElement;

function AppCard({ app }) {
  return h("li", null,
    h("a", { className: "app-card", href: app.page },
      h("img", { src: app.icon, alt: "", width: 88, height: 88 }),
      h("div", null,
        h("h3", null, app.name),
        h("p", null, app.tagline),
        h("p", { className: "app-meta" },
          h("span", { className: "pill" }, app.status),
          h("span", null, app.category)
        )
      )
    )
  );
}

ReactDOM.createRoot(document.getElementById("app-list")).render(
  h("ul", { className: "app-list" }, window.APPS.map((app) => h(AppCard, { key: app.page, app })))
);
