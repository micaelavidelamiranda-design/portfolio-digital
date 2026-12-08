(() => {
  const root = document.getElementById('root');
  const label = 'Recompra desde Mi Perfil';
  const asset = '/portfoliodigital/starbucks/recompra';
  function repair() {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (!walker.currentNode.textContent.includes(label)) continue;
      let section = walker.currentNode.parentElement;
      while (section && section !== root) {
        const videos = section.querySelectorAll('video');
        if (videos.length > 1) break;
        if (videos.length === 1) {
          const original = videos[0];
          const holder = original.parentElement;
          const player = document.createElement('video');
          player.controls = true;
          player.playsInline = true;
          player.preload = 'metadata';
          player.poster = asset + '.jpg';
          player.src = asset + '.mp4';
          player.setAttribute('aria-label', label);
          if (getComputedStyle(holder).position === 'static') holder.style.position = 'relative';
          Object.assign(player.style, {position:'absolute',inset:'0',width:'100%',height:'100%',objectFit:'contain',background:'#d9e8df',zIndex:'100',pointerEvents:'auto'});
          original.pause();
          original.style.visibility = 'hidden';
          holder.append(player);
          observer.disconnect();
          return;
        }
        section = section.parentElement;
      }
    }
  }
  const observer = new MutationObserver(repair);
  observer.observe(root, {childList:true,subtree:true});
  repair();
})();