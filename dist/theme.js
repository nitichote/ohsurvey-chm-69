(() => {
  const storageKey = 'oralSurveyTheme';
  const root = document.documentElement;
  const defaultZoom = '60';
  const themeColors = {
    clear: '#f6f6fa',
    pastel: '#c9b4df',
  };
  let selected = 'clear';

  try {
    if (localStorage.getItem(storageKey) === 'pastel') selected = 'pastel';
  } catch {
    // The default still works when browser storage is unavailable.
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = themeColors[theme];
  }

  applyTheme(selected);

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.getElementById('surveyTheme');
    const zoom = document.getElementById('zoom');

    function applyZoom() {
      root.style.fontSize = `${16 * Number(zoom.value) / 100}px`;
    }

    for (let percent = 25; percent <= 125; percent += 5) {
      zoom.add(new Option(`${percent}%`, String(percent)));
    }
    picker.value = selected;
    zoom.value = defaultZoom;
    applyZoom();

    zoom.addEventListener('change', applyZoom);

    picker.addEventListener('change', () => {
      selected = picker.value === 'pastel' ? 'pastel' : 'clear';
      applyTheme(selected);
      try {
        localStorage.setItem(storageKey, selected);
      } catch {
        // The selected appearance still applies for this visit.
      }
    });
  });
})();
