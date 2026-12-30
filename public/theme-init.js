(function () {
  try {
    var root = document.documentElement;
    var raw =
      window.localStorage.getItem('ff7docGuide.theme') ||
      window.localStorage.getItem('ff7docGuide.state.v2:guest') ||
      window.localStorage.getItem('ff7docGuide.state.v2');
    var theme = 'dark';
    if (raw === 'light' || raw === 'dark') {
      theme = raw;
    } else if (raw && raw.charAt(0) === '{') {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.preferences && parsed.preferences.theme === 'light') {
        theme = 'light';
      }
    }
    if (theme === 'light') {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    } else {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    }
  } catch {
    document.documentElement.classList.add('dark');
    document.documentElement.dataset.theme = 'dark';
  }
})();
