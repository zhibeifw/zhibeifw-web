const downloadLinks = [...document.querySelectorAll('[data-download-platform]')];
const downloadStatus = document.querySelector('[data-download-status]');
const siteDomain = /^(?:www\.)?(zhibeifw\.(?:com|org|app))$/.exec(window.location.hostname)?.[1] ?? 'zhibeifw.com';
const downloadOrigin = 'https://download.' + siteDomain;
const packageSuffixes = { mac: '.dmg', windows: '-win-setup.exe', android: '.apk' };

async function loadDownloadLinks() {
  const response = await fetch('/version.json', { cache: 'no-cache' });
  if (!response.ok) return;
  const release = await response.json();
  for (const link of downloadLinks) {
    const platform = link.dataset.downloadPlatform;
    if (!Object.hasOwn(packageSuffixes, platform)) continue;
    const version = release?.platformVersions?.[platform] ?? release?.version;
    if (typeof version !== 'string' || !/^\d{4}\.\d{2}\.\d{2}$/.test(version)) continue;
    const path = release?.downloads?.[platform];
    if (path !== `/${platform}/zhibeifw-${version}${packageSuffixes[platform]}`) continue;
    link.href = downloadOrigin + path;
    link.removeAttribute('aria-disabled');
  }
}

loadDownloadLinks().catch(() => {
  // An unavailable version file leaves the links disabled.
}).finally(() => {
  downloadStatus.hidden = downloadLinks.every(link => link.hasAttribute('href'));
});
