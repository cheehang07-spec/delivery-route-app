
const e = React.createElement;

function App() {
  const [apiKey, setApiKey] = React.useState("");
  const [start, setStart] = React.useState("");
  const [end, setEnd] = React.useState("");
  const [stores, setStores] = React.useState([]);
  const [storeName, setStoreName] = React.useState("");

  function addStore() {
    if (!storeName) return;
    setStores([...stores, { name: storeName }]);
    setStoreName("");
  }

  return e("div", { className: "container" },
    e("div", { className: "card" },
      e("h2", null, "🚚 Delivery Route Planner (Mobile)"),
      e("input", {
        placeholder: "Google Maps API Key",
        value: apiKey,
        onChange: e => setApiKey(e.target.value)
      }),
      e("input", {
        placeholder: "Start Location",
        value: start,
        onChange: e => setStart(e.target.value)
      }),
      e("input", {
        placeholder: "End Location",
        value: end,
        onChange: e => setEnd(e.target.value)
      })
    ),
    e("div", { className: "card" },
      e("h3", null, "Add Store"),
      e("input", {
        placeholder: "Store name",
        value: storeName,
        onChange: e => setStoreName(e.target.value)
      }),
      e("button", { onClick: addStore }, "Add"),
      stores.map((s, i) =>
        e("div", { key: i, className: "store-item" }, s.name)
      )
    ),
    e("div", { className: "card" },
      e("button", null, "Calculate Route (Coming Soon)")
    )
  );
}

ReactDOM.render(e(App), document.getElementById("app"));
