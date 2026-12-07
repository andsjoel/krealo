;(() => {
  let preference
  try {
    preference = localStorage.getItem('krealo-theme')
  } catch {
    // The system preference is available even when storage is blocked.
  }
  const theme =
    preference === 'dark' || preference === 'light'
      ? preference
      : matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark'
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]').content =
    theme === 'light' ? '#fafafa' : '#101012'
})()
