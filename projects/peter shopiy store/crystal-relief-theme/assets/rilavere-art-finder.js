export function buildFinderUrl(baseUrl, filterKeys, selections) {
  const fallbackOrigin = 'https://rilavere.invalid';
  const url = new URL(baseUrl, fallbackOrigin);

  for (const group of ['subject', 'mood', 'format']) {
    const key = filterKeys[group];
    const value = selections[group];
    if (key && value) url.searchParams.set(key, value);
  }

  return url.origin === fallbackOrigin ? `${url.pathname}${url.search}` : url.toString();
}

const FinderElement = globalThis.HTMLElement ?? class {};

class RilavereArtFinder extends FinderElement {
  connectedCallback() {
    if (this.dataset.bound === 'true') return;
    this.dataset.bound = 'true';
    this.selections = { subject: '', mood: '', format: '' };
    this.enabled = this.dataset.enabled === 'true';
    this.filterKeys = {
      subject: this.dataset.subjectKey,
      mood: this.dataset.moodKey,
      format: this.dataset.formatKey,
    };
    this.link = this.querySelector('[data-finder-submit]');
    this.addEventListener('click', (event) => {
      const button = event.target.closest('[data-finder-option]');
      if (button) this.select(button);
    });
  }

  select(button) {
    const group = button.dataset.group;
    this.querySelectorAll(`[data-finder-option][data-group="${group}"]`).forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    this.selections[group] = button.dataset.value;
    const complete = this.enabled && Object.values(this.selections).every(Boolean);
    this.link.setAttribute('aria-disabled', String(!complete));
    this.link.tabIndex = complete ? 0 : -1;
    if (complete) {
      this.link.href = buildFinderUrl(this.dataset.baseUrl, this.filterKeys, this.selections);
    } else {
      this.link.removeAttribute('href');
    }
  }
}

if (globalThis.customElements && !globalThis.customElements.get('rilavere-art-finder')) {
  globalThis.customElements.define('rilavere-art-finder', RilavereArtFinder);
}
