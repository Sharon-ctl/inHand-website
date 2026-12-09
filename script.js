(() => {
  const releaseApi = 'https://api.github.com/repos/Sharon-ctl/Melora-inHand/releases/latest';
  const latestRelease = 'https://github.com/Sharon-ctl/Melora-inHand/releases/latest';
  const latestApk = latestRelease + '/download/Melora-inHand.apk';

  // This stable URL redirects to the APK attached to the newest GitHub release.
  document.querySelectorAll('[data-download]').forEach((link) => {
    link.href = latestApk;
  });
  document.querySelectorAll('[data-release]').forEach((link) => {
    link.href = latestRelease;
  });
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  fetch(releaseApi, { headers: { Accept: 'application/vnd.github+json' } })
    .then((response) => {
      if (!response.ok) throw new Error('Release lookup unavailable');
      return response.json();
    })
    .then((release) => {
      const apk = (release.assets || []).find((asset) => asset.name === 'Melora-inHand.apk');
      if (!release.tag_name || !apk) throw new Error('Latest release has no APK');
      document.querySelectorAll('[data-version]').forEach((node) => {
        node.textContent = release.tag_name;
      });
      document.querySelectorAll('[data-release]').forEach((link) => {
        link.href = release.html_url || latestRelease;
      });
    })
    .catch(() => {
      document.querySelectorAll('[data-version]').forEach((node) => {
        node.textContent = 'latest';
      });
    });

  const revealItems = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reducedMotion) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

  revealItems.forEach((item) => observer.observe(item));
})();
