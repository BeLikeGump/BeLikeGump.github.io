(() => {
  const tracker = document.querySelector('script[data-goatcounter]');
  if (!tracker) return;

  const base = new URL('/counter/', tracker.dataset.goatcounter);
  document.querySelectorAll('[data-visits]').forEach(async (label) => {
    try {
      const path = encodeURIComponent(label.dataset.visits);
      const response = await fetch(new URL(path + '.json', base), { credentials: 'omit' });
      if (!response.ok) return;

      const { count } = await response.json();
      if (!/^(?:\d+|\d{1,3}(?:[,\s]\d{3})+)$/.test(count)) return;
      label.querySelector('span').textContent = count;
      label.hidden = false;
    } catch {
      // Keep the label hidden if the counter is private, unavailable or blocked.
    }
  });
})();
