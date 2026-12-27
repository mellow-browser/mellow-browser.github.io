const icon = document.querySelector('link[rel="icon"]');
const awake = icon.href;

document.addEventListener('visibilitychange', () => {
  icon.href = document.hidden ? icon.dataset.asleep : awake;
});

if (/^Linux/.test(navigator.platform) && !/Android/.test(navigator.userAgent)) {
  for (const button of document.querySelectorAll('.site-header .button, .hero .button')) button.href = `#${document.querySelector('.download').id}`;
}
