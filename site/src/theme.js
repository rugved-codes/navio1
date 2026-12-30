export function startTheme() {
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  if (!button) return;
  const preference = matchMedia("(prefers-color-scheme: dark)");
  let saved;
  try { saved = localStorage.getItem("navio-theme"); } catch {}
  const update = (theme) => {
    root.dataset.theme = theme;
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", label);
    button.title = label;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#19171f" : "#f5f2f7");
  };
  update(root.dataset.theme || (preference.matches ? "dark" : "light"));
  button.addEventListener("click", () => {
    saved = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("navio-theme", saved); } catch {}
    update(saved);
  });
  preference.addEventListener("change", (event) => {
    if (saved !== "light" && saved !== "dark") update(event.matches ? "dark" : "light");
  });
}
