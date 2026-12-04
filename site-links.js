const siteDomain = /^(?:www\.)?(zhibeifw\.(?:com|org|app))$/.exec(window.location.hostname)?.[1] ?? 'zhibeifw.com';

for (const link of document.querySelectorAll("[data-blog-link]")) {
  link.href = `https://blog.${siteDomain}/`;
}
