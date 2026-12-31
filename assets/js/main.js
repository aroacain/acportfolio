// ====== Reviews slider (arrow buttons scroll the track one "page") ======
(function () {
  const track = document.querySelector('.review-track');
  if (!track) return;
  document.querySelectorAll('.slider-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = Number(btn.dataset.dir);
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
      const atStart = track.scrollLeft <= 5;
      if (dir > 0 && atEnd) track.scrollTo({ left: 0 });
      else if (dir < 0 && atStart) track.scrollTo({ left: track.scrollWidth });
      else track.scrollBy({ left: dir * track.clientWidth });
    });
  });
})();

// ====== Smart GIF upgrade for the Global Experience map ======
(function () {
  const img = document.getElementById('global-map');
  if (!img) return;

  const isSmallScreen = window.matchMedia('(max-width: 640px)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conn = navigator.connection || navigator.webkitConnection || navigator.mozConnection;
  const saveData = !!(conn && conn.saveData);
  const slowLink = !!(conn && /^(slow-2g|2g)$/.test(conn.effectiveType || ''));
  if (isSmallScreen || prefersReducedMotion || saveData || slowLink) return;

  const upgrade = () => {
    const gif = img.getAttribute('data-gif');
    if (!gif) return;
    const loader = new Image();
    loader.onload = () => { img.src = gif; };
    loader.src = gif;
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      if (entries.some((e) => e.isIntersecting)) { upgrade(); obs.disconnect(); }
    }, { rootMargin: '200px 0px' });
    io.observe(img);
  } else {
    window.addEventListener('load', () => setTimeout(upgrade, 800), { once: true });
  }
})();
