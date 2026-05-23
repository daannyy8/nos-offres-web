(function () {
  var KEY = 'lisse_cart_v1'

  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]')
    } catch (e) {
      return []
    }
  }

  function write(items) {
    localStorage.setItem(KEY, JSON.stringify(items))
    updateBadge()
  }

  function updateBadge() {
    var n = read().reduce(function (s, i) {
      return s + i.qty
    }, 0)
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = n > 99 ? '99+' : String(n)
    })
  }

  window.lisseCart = {
    add: function (id, name, price, image) {
      var items = read()
      var found = items.find(function (i) {
        return i.id === id
      })
      if (found) found.qty += 1
      else items.push({ id: id, name: name, price: price, image: image, qty: 1 })
      write(items)
    },
    items: read,
    setQty: function (id, qty) {
      var items = read()
      var i = items.find(function (x) {
        return x.id === id
      })
      if (i) {
        i.qty = Math.max(0, qty)
        write(items.filter(function (x) {
          return x.qty > 0
        }))
      }
    },
    clear: function () {
      write([])
    },
  }

  document.querySelectorAll('[data-add-cart]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.lisseCart.add(
        btn.getAttribute('data-id'),
        btn.getAttribute('data-name'),
        Number(btn.getAttribute('data-price')),
        btn.getAttribute('data-img'),
      )
      btn.textContent = 'Ajouté ✓'
      setTimeout(function () {
        btn.textContent = 'Ajouter au panier'
      }, 1200)
    })
  })

  function renderPanier() {
    var root = document.getElementById('panier-root')
    if (!root) return
    var items = read()
    var wrap = document.getElementById('checkout-wrap')
    if (!items.length) {
      root.innerHTML =
        '<div class="empty-cart"><p>Votre sélection est vide.</p><p><a href="index.html">Voir la boutique</a></p></div>'
      if (wrap) wrap.style.display = 'none'
      return
    }
    if (wrap) wrap.style.display = ''
    var html = ''
    var total = 0
    items.forEach(function (item, idx) {
      var sub = item.price * item.qty
      total += sub
      html +=
        '<div class="cart-line" style="animation-delay:' +
        idx * 0.05 +
        's">' +
        '<img src="' +
        item.image +
        '" alt="" width="72" height="72" loading="lazy"/>' +
        '<div class="cart-line__info"><strong>' +
        item.name +
        '</strong><br/><span class="price">' +
        item.price.toFixed(2) +
        ' € × ' +
        item.qty +
        '</span></div>' +
        '<button type="button" class="btn-add" style="width:auto;padding:0.4rem 0.65rem;font-size:0.8rem" data-remove="' +
        item.id +
        '">Retirer</button></div>'
    })
    html +=
      '<div class="cart-total"><span>Total TTC</span><span>' +
      total.toFixed(2) +
      ' €</span></div>'
    root.innerHTML = html
    root.querySelectorAll('[data-remove]').forEach(function (b) {
      b.addEventListener('click', function () {
        window.lisseCart.setQty(b.getAttribute('data-remove'), 0)
        renderPanier()
      })
    })
  }

  var payForm = document.getElementById('checkout-form')
  if (payForm) {
    payForm.addEventListener('submit', function (e) {
      e.preventDefault()
      var ok = document.getElementById('order-confirm')
      window.lisseCart.clear()
      updateBadge()
      if (ok) {
        ok.hidden = false
        ok.scrollIntoView({ behavior: 'smooth' })
      }
      payForm.querySelector('fieldset') &&
        (payForm.querySelector('fieldset').disabled = true)
    })
  }

  updateBadge()
  renderPanier()
})()
