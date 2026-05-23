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
      { rootMargin: '0px 0px -10% 0px', threshold: 0.06 },
    )
    obs.observe(el)
  })

  document.querySelectorAll('.slot').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.slot').forEach(function (b) {
        b.classList.remove('is-picked')
      })
      btn.classList.add('is-picked')
      var inp = document.getElementById('slot-value')
      if (inp) inp.value = btn.getAttribute('data-time') || ''
    })
  })

  var form = document.getElementById('rdv-form')
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var ok = document.getElementById('rdv-success')
      if (ok) ok.classList.add('is-visible')
      form.reset()
      document.querySelectorAll('.slot').forEach(function (b) {
        b.classList.remove('is-picked')
      })
    })
  }
})()
