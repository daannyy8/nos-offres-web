(function () {
  var KEY = 'nordline_cart_v1'
  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]')
    } catch (e) {
      return []
    }
  }
  function write(items) {
    localStorage.setItem(KEY, JSON.stringify(items))
    document.querySelectorAll('[data-nordline-count]').forEach(function (el) {
      var n = items.reduce(function (s, i) {
        return s + i.qty
      }, 0)
      el.textContent = n || '0'
    })
  }
  window.nordlineCart = {
    add: function (id, name, price, img) {
      var items = read()
      var f = items.find(function (i) {
        return i.id === id
      })
      if (f) f.qty += 1
      else items.push({ id: id, name: name, price: price, img: img, qty: 1 })
      write(items)
    },
    items: read,
    clear: function () {
      write([])
    },
  }
  document.querySelectorAll('[data-nordline-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.nordlineCart.add(
        btn.getAttribute('data-id'),
        btn.getAttribute('data-name'),
        Number(btn.getAttribute('data-price')),
        btn.getAttribute('data-img'),
      )
      btn.textContent = 'Ajouté'
      setTimeout(function () {
        btn.textContent = 'Ajouter'
      }, 1000)
    })
  })
  write(read())
})()
