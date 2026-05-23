(function () {
  function picsumUrl(img) {
    var seed = (img.getAttribute('src') || img.alt || 'demo')
      .replace(/\W+/g, '')
      .slice(-32)
    var w = img.getAttribute('width') || img.naturalWidth || 800
    var h = img.getAttribute('height') || img.naturalHeight || 600
    if (!w || w < 64) w = 800
    if (!h || h < 64) h = Math.round((Number(w) * 3) / 4)
    return (
      'https://picsum.photos/seed/' +
      encodeURIComponent(seed || 'demo') +
      '/' +
      w +
      '/' +
      h
    )
  }

  function bind(img) {
    if (img.dataset.fallbackBound) return
    img.dataset.fallbackBound = '1'
    img.addEventListener('error', function onErr() {
      if (img.dataset.retried === 'picsum') return
      img.dataset.retried = 'picsum'
      img.src = picsumUrl(img)
    })
  }

  document.querySelectorAll('img').forEach(bind)

  if ('MutationObserver' in window) {
    new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        m.addedNodes.forEach(function (node) {
          if (node.nodeName === 'IMG') bind(node)
          if (node.querySelectorAll) node.querySelectorAll('img').forEach(bind)
        })
      })
    }).observe(document.body, { childList: true, subtree: true })
  }
})()
