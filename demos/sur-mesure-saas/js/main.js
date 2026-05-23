(function () {
  document.querySelectorAll('[data-chart-hover]').forEach(function (bar) {
    bar.addEventListener('mouseenter', function () {
      bar.style.filter = 'brightness(1.15)'
    })
    bar.addEventListener('mouseleave', function () {
      bar.style.filter = ''
    })
  })
})()
