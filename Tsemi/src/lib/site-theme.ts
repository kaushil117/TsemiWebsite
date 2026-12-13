// Retain preferences saved by the original Signals theme switch.
export const themePreference = "tsemi:silicon-theme"

export const initializeTheme = 'try{if(localStorage.getItem("' + themePreference + '")==="light"){document.documentElement.dataset.theme="light"}}catch{}'
