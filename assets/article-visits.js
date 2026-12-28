async function showArticleVisits() {
  const tracker = document.querySelector('script[data-goatcounter]');
  const label = document.querySelector('.post-meta [data-visits]');
  if (!tracker || !label) return;

  try {
    const path = encodeURIComponent(label.dataset.visits);
    const url = new URL('/counter/' + path + '.json', tracker.dataset.goatcounter);
    const response = await fetch(url, { credentials: 'omit' });
    if (!response.ok) return;

    const { count } = await response.json();
    if (!/^(?:\d+|\d{1,3}(?:[,\s]\d{3})+)$/.test(count)) return;
    label.querySelector('span').textContent = count;
    label.hidden = false;
  } catch {
    // Keep the label hidden if the counter is private, unavailable or blocked.
  }
}

showArticleVisits();
