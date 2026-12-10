(() => {
  const storageKey = 'oralSurveyTheme';
  const root = document.documentElement;
  const themes = {
    clear: { zoom: '90', color: '#f1f2f6' },
    pastel: { zoom: '60', color: '#c9b4df' },
  };
  let selected = 'clear';

  try {
    if (localStorage.getItem(storageKey) === 'pastel') selected = 'pastel';
  } catch {
    // The default still works when browser storage is unavailable.
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = themes[theme].color;
  }

  applyTheme(selected);

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.getElementById('surveyTheme');
    const zoom = document.getElementById('zoom');
    let zoomWasSet = false;

    function applyZoom() {
      root.style.fontSize = `${16 * Number(zoom.value) / 100}px`;
    }

    for (let percent = 25; percent <= 125; percent += 5) {
      zoom.add(new Option(`${percent}%`, String(percent)));
    }
    picker.value = selected;
    zoom.value = themes[selected].zoom;
    applyZoom();

    zoom.addEventListener('change', () => {
      zoomWasSet = true;
      applyZoom();
    });

    picker.addEventListener('change', () => {
      selected = picker.value === 'pastel' ? 'pastel' : 'clear';
      applyTheme(selected);
      if (!zoomWasSet) {
        zoom.value = themes[selected].zoom;
        applyZoom();
      }
      try {
        localStorage.setItem(storageKey, selected);
      } catch {
        // The selected appearance still applies for this visit.
      }
    });
  });
})();
