(() => {
  const root = document.getElementById('root');
  const directory = '/portfoliodigital/starbucks/';
  function mount() {
    for (const image of root.querySelectorAll('img')) {
      if (!(image.currentSrc || image.src).includes('recompra-estatica.png')) continue;
      if (image.parentElement.querySelector('[data-recompra-original]')) continue;
      const player = document.createElement('video');
      player.dataset.recompraOriginal = '';
      player.className = image.className;
      player.style.cssText = image.style.cssText;
      Object.assign(player.style, {
        position: 'absolute', inset: '0', width: '100%', height: '100%',
        objectFit: 'contain', background: '#d9e8df', pointerEvents: 'auto', zIndex: '2'
      });
      player.controls = true;
      player.playsInline = true;
      player.preload = 'metadata';
      player.poster = directory + 'recompra-estatica.png';
      player.src = directory + 'recompra-original.mp4';
      player.setAttribute('aria-label', 'Video de recompra desde Mi Perfil');
      const holder = image.parentElement;
      if (getComputedStyle(holder).position === 'static') holder.style.position = 'relative';
      holder.style.pointerEvents = 'auto';
      image.style.opacity = '0';
      image.after(player);
    }
  }
  const observer = new MutationObserver(mount);
  observer.observe(root, {subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'srcset']});
  mount();
})();