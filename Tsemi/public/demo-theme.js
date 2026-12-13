(() => {
  const preference = "tsemi:silicon-theme"
  const root = document.documentElement

  try {
    if (localStorage.getItem(preference) === "light") root.dataset.theme = "light"
  } catch {
    // Use the default theme if storage is disabled.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("[data-theme-toggle]")
    if (!button) return

    function updateLabel() {
      button.textContent = root.dataset.theme === "light" ? "Dark mode" : "Light mode"
    }

    updateLabel()
    button.addEventListener("click", () => {
      const theme = root.dataset.theme === "light" ? "dark" : "light"
      root.dataset.theme = theme
      updateLabel()
      try {
        localStorage.setItem(preference, theme)
      } catch {
        // Keep the switch usable for this visit.
      }
    })
  })
})()
