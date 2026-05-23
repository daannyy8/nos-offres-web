(function () {
  document.querySelectorAll('.reveal').forEach(function (el) {
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    obs.observe(el)
  })

  var form = document.getElementById('contact-form')
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var ok = document.getElementById('form-success')
      if (ok) {
        ok.classList.add('is-visible')
        form.reset()
      }
    })
  }
})()
