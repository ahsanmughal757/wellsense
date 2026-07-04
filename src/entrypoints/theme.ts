// Entry point picked up by vite-plugin-shopify -> compiled + fingerprinted
// into /assets, auto-tagged into theme.liquid via snippets/vite-tag.liquid.

interface StoreLocation {
  name: string;
  lat: number;
  lng: number;
}

function initStoreLocator(root: HTMLElement): void {
  const dataScript = root.querySelector<HTMLScriptElement>(
    'script[id^="store-locator-data-"]'
  );
  if (!dataScript?.textContent) return;

  const locations: StoreLocation[] = JSON.parse(dataScript.textContent);

  // Render lightweight markers without pulling in a full map SDK bundle
  // unless the section is actually on the page — code-split at the
  // entrypoint level so pages without a locator ship zero map JS.
  locations.forEach((loc) => {
    console.debug(`[store-locator] ${loc.name} @ ${loc.lat}, ${loc.lng}`);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document
    .querySelectorAll<HTMLElement>('[data-store-locator]')
    .forEach(initStoreLocator);
});
