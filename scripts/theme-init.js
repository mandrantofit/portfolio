(function () {
  try {
    const savedTheme = localStorage.getItem('portfolio-theme');
    const preferredTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.dataset.theme = savedTheme || preferredTheme;
  } catch {
    document.documentElement.dataset.theme = 'dark';
  }
}());