/* SYLQERA — interaction layer. All core interactions are vanilla JavaScript. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = value => `PKR ${Number(value).toLocaleString('en-PK')}`;
  const safeRead = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
  const safeWrite = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be disabled */ } };
  const pexels = id => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
  const unsplash = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

  const products = [
    {id:1,name:'Velvet Matte Lipstick',category:'Lips',price:1850,rating:4.9,reviews:128,label:'BESTSELLER',description:'A velvety, richly pigmented lipstick with a soft-focus matte finish and a comfortable feel. Wear one swipe or build your colour.',detail:'Soft matte finish · 3.8 g · Comfortable colour payoff',shades:[['Rose Muse','#b66b70'],['Bare Blush','#c58a7b'],['Cocoa Kiss','#79483e'],['Ruby Hour','#9d263e']],gallery:[pexels(6648494),pexels(7588563),'assets/products/velvet-matte-lipstick.webp','assets/swatches/velvet-matte-lipstick-swatch.svg']},
    {id:2,name:'Second Skin Foundation',category:'Face',price:2950,rating:4.8,reviews:94,label:'NEW DROP',description:'Buildable coverage with a natural-looking finish. Choose a shade that blends beautifully into your everyday routine.',detail:'Buildable coverage · Natural finish · 30 ml',shades:[['Porcelain','#f0d3bd'],['Warm Beige','#d6a77e'],['Golden Tan','#b77b50'],['Deep Mocha','#704631']],gallery:[pexels(9218724),pexels(8214081),'assets/products/second-skin-foundation.webp','assets/swatches/second-skin-foundation-swatch.svg']},
    {id:3,name:'Petal Cream Blush',category:'Face',price:1650,rating:4.9,reviews:76,label:'COMMUNITY LOVE',description:'A blendable pop of colour that melts into the skin. Tap on a little for a fresh flush or build it for a bolder look.',detail:'Cream texture · Soft-focus glow · 8 g',shades:[['Peach Bloom','#e79a7e'],['Pink Petal','#cf788b'],['Berry Flush','#a94f68']],gallery:[pexels(8129896),pexels(12323050),'assets/products/petal-cream-blush.webp','assets/swatches/petal-cream-blush-swatch.svg']},
    {id:4,name:'Lash Muse Mascara',category:'Eyes',price:1450,rating:4.7,reviews:63,label:'THE ICON',description:'Define, lift and add a little drama. Buildable pigment for beautifully framed eyes, from everyday to after-dark.',detail:'Buildable volume · Deep pigment · 9 ml',shades:[['Classic Black','#211b1a'],['Soft Brown','#594039']],gallery:[pexels(6713326),pexels(6713325),'assets/products/lash-muse-mascara.webp','assets/swatches/lash-muse-mascara-swatch.svg']},
    {id:5,name:'Glow Veil Highlighter',category:'Face',price:2100,rating:4.8,reviews:52,label:'GLOW PICK',description:'A finely luminous highlight that catches the light without overpowering your look. Wear it softly or turn up the glow.',detail:'Silky powder · Light-reflecting finish · 7 g',shades:[['Champagne Glow','#e6c29b'],['Rose Gold','#d9a08b'],['Golden Hour','#c58b50']],gallery:[pexels(8990725),pexels(8990730),'assets/products/glow-veil-highlighter.webp','assets/swatches/glow-veil-highlighter-swatch.svg']},
    {id:6,name:'Precision Liquid Liner',category:'Eyes',price:1250,rating:4.8,reviews:41,label:'EVERYDAY',description:'Create a fine flick or a bold graphic line with a precise tip and richly pigmented colour.',detail:'Precision tip · Smooth application · 1 ml',shades:[['Ink Black','#171515'],['Espresso','#49352e']],gallery:[pexels(7514857),pexels(7290108),'assets/products/precision-liquid-liner.webp','assets/swatches/precision-liquid-liner-swatch.svg']},
    {id:7,name:'Soft Focus Setting Powder',category:'Face',price:1950,rating:4.6,reviews:38,label:'MAKEUP ESSENTIAL',description:'A lightweight finishing touch to soften the look of shine and leave makeup looking polished.',detail:'Soft-focus finish · Lightweight feel · 10 g',shades:[['Translucent','#e6d7c7'],['Warm Beige','#c9a17f']],gallery:[pexels(5655050),pexels(7881276),'assets/products/soft-focus-setting-powder.webp','assets/swatches/soft-focus-setting-powder-swatch.svg']},
    {id:8,name:'Satin Shine Lip Gloss',category:'Lips',price:1350,rating:4.9,reviews:88,label:'JUST IN',description:'A glossy veil of shine with a smooth, cushiony feel. Wear alone or layer over your favourite lipstick.',detail:'High-shine finish · Cushion-soft feel · 5 ml',shades:[['Clear Gleam','#e8c9bb'],['Pink Quartz','#d98d9a'],['Toffee Shine','#a66c4d']],gallery:[pexels(32272839),pexels(5313644),'assets/products/satin-shine-lip-gloss.webp','assets/swatches/satin-shine-lip-gloss-swatch.svg']},
    {id:9,name:'Sculpt & Define Brow Pencil',category:'Eyes',price:1100,rating:4.8,reviews:34,label:'BROW FAVOURITE',description:'A fine-tip brow pencil to shape, define and fill sparse areas with natural-looking hair strokes.',detail:'Micro-fine tip · Spoolie brush · 1.2 g',shades:[['Soft Brown','#795443'],['Deep Brunette','#493128'],['Ash Brown','#8b7467']],gallery:[pexels(5240247),pexels(8214033),'assets/products/sculpt-define-brow-pencil.webp','assets/swatches/sculpt-define-brow-pencil-swatch.svg']},
    {id:10,name:'Soft Glam Eyeshadow Palette',category:'Eyes',price:2750,rating:4.9,reviews:57,label:'GLAM EDIT',description:'A curated mix of soft mattes and luminous shimmer shades for effortless everyday looks and evening glam.',detail:'9 blendable shades · Matte & shimmer · 12 g',shades:[['Nude Story','#b58c79'],['Rose Edit','#b87980'],['Mocha Muse','#74564b']],gallery:[pexels(7514872),pexels(7588585),'assets/products/soft-glam-eyeshadow-palette.webp','assets/swatches/soft-glam-eyeshadow-palette-swatch.svg']},
    {id:11,name:'Dew Drop Makeup Primer',category:'Face',price:2250,rating:4.7,reviews:29,label:'PREP YOUR CANVAS',description:'A silky, hydrating primer that helps makeup glide on smoothly and creates a fresh, comfortable base.',detail:'Hydrating feel · Smooth base · 30 ml',shades:[['Dewy Clear','#e8d7c6'],['Soft Radiance','#e6c7b0']],gallery:[pexels(6543552),pexels(7010890),'assets/products/dew-drop-makeup-primer.webp','assets/swatches/dew-drop-makeup-primer-swatch.svg']},
    {id:12,name:'Stay All Day Setting Spray',category:'Face',price:1850,rating:4.8,reviews:46,label:'LASTING FINISH',description:'A fine, refreshing mist that helps your finished makeup look fresh and comfortable throughout the day.',detail:'Fine mist · Lightweight finish · 80 ml',shades:[['Original Mist','#eadbd2'],['Glow Mist','#e9c7bc']],gallery:[pexels(7321281),pexels(7019490),'assets/products/stay-all-day-setting-spray.webp','assets/swatches/stay-all-day-setting-spray-swatch.svg']}
  ];

  const heroSlides = [
    [pexels(7514869), pexels(9606834)],
    [pexels(8214081), pexels(7290085)],
    [pexels(9218724), pexels(8387380)],
    [pexels(6648491), pexels(7290085)]
  ];
  const ritualSlides = [pexels(7514869), pexels(8387380), pexels(6648491), pexels(9606834)];
  let currentFilter = 'all';
  let currentCollection = 'all';
  let currentSort = 'featured';
  let cart = safeRead('sylqera-cart-v2', []);
  let favourites = safeRead('sylqera-favourites-v2', []);
  let customerReviews = safeRead('sylqera-reviews-v2', []);
  let activeHero = 0, activeRitual = 0, activeReview = 0, heroTimer, ritualTimer, reviewTimer;
  let currentProduct = null, currentShade = 0, currentQty = 1, currentDetailImage = 0;

  function toast(message) {
    const el = $('#toast'); if (!el) return;
    el.textContent = message; el.classList.add('show');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 2500);
  }
  function setImage(img, src, alt) {
    if (!img) return;
    img.style.opacity = '0';
    const next = new Image();
    next.onload = () => { img.src = src; if (alt) img.alt = alt; img.style.opacity = '1'; };
    next.onerror = () => { img.style.opacity = '1'; };
    next.src = src;
  }
  function renderProducts(list = products) {
    const grid = $('#product-grid'); if (!grid) return;
    if (!list.length) { grid.innerHTML = '<p class="no-results">No products found. Try another search.</p>'; return; }
    grid.innerHTML = list.map((p, index) => `
      <article class="product-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Explore ${p.name}" style="animation-delay:${(index%4)*70}ms">
        <div class="product-image"><img class="product-photo" src="${p.gallery[0]}" alt="${p.name} makeup application and product photo" loading="lazy"><span class="product-label">${p.label}</span><span class="product-count">01 / 04</span>
          <button class="gallery-arrow gallery-prev" data-gallery="-1" aria-label="Previous image">‹</button><button class="gallery-arrow gallery-next" data-gallery="1" aria-label="Next image">›</button>
          <button class="product-open" data-open-product="${p.id}">CHOOSE SHADE & EXPLORE ↗</button></div>
        <div class="product-meta"><div class="product-meta-top"><h3>${p.name}</h3><span class="product-price">${money(p.price)}</span></div><div class="product-rating">★★★★★ <span>(${p.reviews})</span></div><div class="product-bottom"><span class="product-category">${p.category.toUpperCase()}</span><button class="wishlist ${favourites.includes(p.id) ? 'active' : ''}" data-favourite="${p.id}" aria-label="${favourites.includes(p.id) ? 'Remove from' : 'Add to'} wishlist">${favourites.includes(p.id) ? '♥' : '♡'}</button></div></div>
      </article>`).join('');
  }
  function visibleProducts() {
    let list = products.filter(p => currentFilter === 'all' || p.category === currentFilter);
    if (currentCollection === 'bestsellers') list = list.filter(p => p.label === 'BESTSELLER' || p.rating >= 4.9);
    if (currentCollection === 'new') list = list.filter(p => p.label === 'NEW DROP' || p.label === 'JUST IN');
    if (currentSort === 'price-low') list.sort((a,b) => a.price-b.price);
    if (currentSort === 'price-high') list.sort((a,b) => b.price-a.price);
    if (currentSort === 'rating') list.sort((a,b) => b.rating-a.rating || b.reviews-a.reviews);
    return list;
  }
  function refreshProducts() { renderProducts(visibleProducts()); }
  function setFilter(filter) {
    currentFilter = filter; currentCollection = 'all';
    $$('.filter-btn').forEach(button => button.classList.toggle('active', button.dataset.filter === filter));
    $$('.collection-chip').forEach(button => button.classList.toggle('active', button.dataset.collection === 'all'));
    refreshProducts();
  }
  function setCollection(collection) {
    currentCollection = collection;
    $$('.collection-chip').forEach(button => button.classList.toggle('active', button.dataset.collection === collection));
    refreshProducts();
  }
  function openModal(id) { const modal = document.getElementById(id); if (!modal) return; closeSearch(); modal.classList.add('open'); document.body.classList.add('locked'); }
  function closeModal(modal) { if (modal) modal.classList.remove('open'); if (!$('.modal-layer.open') && !$('#cart-drawer').classList.contains('open')) document.body.classList.remove('locked'); }
  function openProduct(id) {
    currentProduct = products.find(p => p.id === Number(id)); if (!currentProduct) return;
    currentShade = 0; currentQty = 1; currentDetailImage = 0;
    renderProductModal(); openModal('product-modal');
  }
  function renderProductModal() {
    const p = currentProduct; if (!p) return;
    $('#product-modal-content').innerHTML = `<div class="product-detail-layout">
      <div><div class="detail-gallery-main"><img id="detail-main-image" src="${p.gallery[currentDetailImage]}" alt="${p.name} beauty application photo"></div><div class="detail-thumbs">${p.gallery.map((src,i)=>`<button class="detail-thumb ${i===currentDetailImage?'active':''}" data-detail-image="${i}" aria-label="View product photo ${i+1}"><img src="${src}" alt="${i<2?'Application':'Product'} view" loading="lazy"></button>`).join('')}</div></div>
      <div class="detail-copy"><small class="eyebrow">SYLQERA / ${p.category.toUpperCase()}</small><h2>${p.name}</h2><div class="detail-rating">★★★★★ &nbsp; ${p.rating}/5 <span>(${p.reviews} ratings)</span></div><div class="detail-price"><span>PRICE</span><b>${money(p.price)}</b></div><p>${p.description}</p><div class="shade-title">CHOOSE YOUR SHADE</div><div class="swatches">${p.shades.map((s,i)=>`<button class="shade-swatch ${i===0?'active':''}" data-shade="${i}" style="background:${s[1]}" aria-label="${s[0]}" title="${s[0]}"></button>`).join('')}</div><div class="shade-name">Selected: <b id="selected-shade">${p.shades[0][0]}</b></div><div class="detail-purchase"><div class="quantity"><button id="qty-minus" aria-label="Decrease quantity">−</button><span id="qty-value">1</span><button id="qty-plus" aria-label="Increase quantity">+</button></div><button class="button button-dark" id="detail-add">ADD TO BAG — ${money(p.price)} ↗</button></div><div class="detail-accordions"><details open><summary>PRODUCT DETAILS</summary><p>${p.detail}. Product photos are illustrative; shade appearance may vary by screen.</p></details><details><summary>DELIVERY & CASH ON DELIVERY</summary><p>Cash on delivery is available. Our team will confirm delivery details and charges through WhatsApp after you submit your order request.</p></details><details><summary>REVIEWS (${p.reviews + customerReviews.filter(r => r.product === p.name).length})</summary><p>${customerReviews.filter(r => r.product === p.name).map(r => `<b>${escapeHtml(r.name)}</b> · ${'★'.repeat(r.rating)}<br>${escapeHtml(r.comment)}`).join('<br><br>') || 'Community rating is shown above. Customer-submitted demo reviews are saved in this browser.'}</p></details></div></div></div>`;
    $$('[data-detail-image]').forEach(btn => btn.addEventListener('click', () => { currentDetailImage = Number(btn.dataset.detailImage); setImage($('#detail-main-image'), p.gallery[currentDetailImage], `${p.name} photo ${currentDetailImage+1}`); $$('[data-detail-image]').forEach(b => b.classList.toggle('active', b === btn)); }));
    $$('[data-shade]').forEach(btn => btn.addEventListener('click', () => { currentShade = Number(btn.dataset.shade); $$('[data-shade]').forEach(b => b.classList.toggle('active', b === btn)); $('#selected-shade').textContent = p.shades[currentShade][0]; }));
    $('#qty-minus').addEventListener('click', () => { currentQty = Math.max(1, currentQty - 1); $('#qty-value').textContent = currentQty; });
    $('#qty-plus').addEventListener('click', () => { currentQty = Math.min(20, currentQty + 1); $('#qty-value').textContent = currentQty; });
    $('#detail-add').addEventListener('click', () => { addToCart(p.id, currentShade, currentQty); closeModal($('#product-modal')); openCart(); });
  }
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function addToCart(id, shadeIndex, quantity = 1) {
    const p = products.find(item => item.id === Number(id)); if (!p) return;
    const shade = p.shades[shadeIndex]?.[0] || p.shades[0][0];
    const existing = cart.find(item => item.id === p.id && item.shade === shade);
    if (existing) existing.qty = Math.min(20, existing.qty + quantity); else cart.push({id:p.id, shade, qty:quantity});
    safeWrite('sylqera-cart-v2', cart); renderCart(); toast(`${p.name} added to your bag`);
  }
  function renderCart() {
    const count = cart.reduce((sum,item) => sum + item.qty, 0); $('#bag-count').textContent = count;
    const list = $('#cart-items');
    if (!cart.length) list.innerHTML = '<p class="empty-cart">Your bag is waiting for something beautiful.</p>';
    else list.innerHTML = cart.map((item,index) => { const p = products.find(product => product.id === item.id); return `<div class="cart-item"><img src="${p.gallery[2]}" alt="${p.name}"><div><h4>${p.name}</h4><p>${item.shade}</p><strong>${money(p.price * item.qty)}</strong><div class="cart-qty"><button data-cart-minus="${index}" aria-label="Decrease">−</button><span>${item.qty}</span><button data-cart-plus="${index}" aria-label="Increase">+</button><button class="remove-item" data-cart-remove="${index}">REMOVE</button></div></div></div>`; }).join('');
    const total = cart.reduce((sum,item) => sum + products.find(p => p.id === item.id).price * item.qty, 0);
    $('#cart-subtotal').textContent = money(total); $('#checkout-total').textContent = money(total);
    const threshold = 5000, remaining = Math.max(0, threshold-total);
    $('#shipping-progress-copy').textContent = remaining ? `Add ${money(remaining)} to unlock complimentary delivery.` : 'Complimentary delivery unlocked for this order ✦';
    $('#shipping-progress-fill').style.width = `${Math.min(100, total/threshold*100)}%`;
  }
  function openCart() { closeSearch(); $('#cart-drawer').classList.add('open'); $('#cart-drawer').setAttribute('aria-hidden','false'); $('#backdrop').classList.add('open'); document.body.classList.add('locked'); }
  function closeCart() { $('#cart-drawer').classList.remove('open'); $('#cart-drawer').setAttribute('aria-hidden','true'); $('#backdrop').classList.remove('open'); if (!$('.modal-layer.open')) document.body.classList.remove('locked'); }
  function openSearch() { $('#search-panel').classList.add('open'); $('#search-panel').setAttribute('aria-hidden','false'); document.body.classList.add('locked'); setTimeout(() => $('#search-input').focus(), 180); }
  function closeSearch() { $('#search-panel').classList.remove('open'); $('#search-panel').setAttribute('aria-hidden','true'); if (!$('.modal-layer.open') && !$('#cart-drawer').classList.contains('open')) document.body.classList.remove('locked'); }
  function renderSearch(query) { const q = query.trim().toLowerCase(); const matches = q ? products.filter(p => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)) : []; $('#search-results').innerHTML = matches.map(p => `<button class="search-result" data-search-product="${p.id}">${p.name} · ${money(p.price)}</button>`).join('') || (q ? '<small>No matching makeup found.</small>' : ''); }
  function checkoutMessage(data) {
    const items = cart.map(item => { const p = products.find(product => product.id === item.id); return `• ${p.name} / ${item.shade} / Qty ${item.qty} / ${money(p.price * item.qty)}`; }).join('\n');
    const total = cart.reduce((sum,item) => sum + products.find(p => p.id === item.id).price * item.qty, 0);
    return `Hello SYLQERA! I would like to place a Cash on Delivery order.\n\n${items}\n\nTOTAL: ${money(total)}\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nAddress: ${data.get('address')}\nNotes: ${data.get('notes') || 'None'}\n\nPlease confirm my order.`;
  }
  function setHero(index) {
    activeHero = (index + heroSlides.length) % heroSlides.length;
    setImage($('#hero-main'), heroSlides[activeHero][0], 'Woman applying makeup'); setImage($('#hero-detail'), heroSlides[activeHero][1], 'Close-up makeup application');
    $$('.hero-dot').forEach((dot,i) => dot.classList.toggle('active', i === activeHero)); $('#hero-counter').textContent = `0${activeHero+1} — 0${heroSlides.length}`;
  }
  function startHero() { clearInterval(heroTimer); heroTimer = setInterval(() => setHero(activeHero + 1), 5200); }
  function setRitual(index) { activeRitual = (index + ritualSlides.length) % ritualSlides.length; setImage($('#ritual-photo'), ritualSlides[activeRitual], 'Makeup application ritual'); $('#ritual-number').textContent = `0${activeRitual+1} / 04`; $$('.ritual-step').forEach((button,i) => button.classList.toggle('active', i === activeRitual)); }
  function setReview(index) { activeReview = (index + 3) % 3; $('#review-track').style.transform = `translateX(-${activeReview * 100}%)`; $('#review-page').textContent = `0${activeReview+1} — 03`; }

  // Product cards: image arrows never open the detail modal; tapping the card does.
  $('#product-grid').addEventListener('click', event => {
    const card = event.target.closest('.product-card'); if (!card) return;
    const id = Number(card.dataset.id);
    const galleryButton = event.target.closest('[data-gallery]');
    if (galleryButton) {
      event.preventDefault(); event.stopPropagation(); const p = products.find(item => item.id === id); const image = $('.product-photo', card);
      let index = Number(card.dataset.galleryIndex || 0); index = (index + Number(galleryButton.dataset.gallery) + 4) % 4; card.dataset.galleryIndex = index;
      setImage(image, p.gallery[index], index < 2 ? `${p.name} being applied by a model` : index === 2 ? `${p.name} product photograph` : `${p.name} shade and texture swatch`); $('.product-count',card).textContent = `0${index+1} / 04`; return;
    }
    if (event.target.closest('[data-favourite]')) { const button = event.target.closest('[data-favourite]'); const productId = Number(button.dataset.favourite); favourites = favourites.includes(productId) ? favourites.filter(id => id !== productId) : [...favourites, productId]; safeWrite('sylqera-favourites-v2', favourites); button.classList.toggle('active', favourites.includes(productId)); button.textContent = favourites.includes(productId) ? '♥' : '♡'; return; }
    openProduct(id);
  });
  $('#product-grid').addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('product-card')) { event.preventDefault(); openProduct(event.target.dataset.id); } });
  $$('.filter-btn').forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  $$('.collection-chip').forEach(button => button.addEventListener('click', () => setCollection(button.dataset.collection)));
  $('#product-sort').addEventListener('change', event => { currentSort = event.target.value; refreshProducts(); });
  $$('[data-category-link],[data-nav-filter],[data-footer-filter]').forEach(link => link.addEventListener('click', () => { const filter = link.dataset.categoryLink || link.dataset.navFilter || link.dataset.footerFilter; if (filter) setFilter(filter); }));
  $('#menu-toggle').addEventListener('click', () => $('#main-nav').classList.toggle('open'));
  $$('#main-nav a').forEach(link => link.addEventListener('click', () => $('#main-nav').classList.remove('open')));
  $('#bag-open').addEventListener('click', openCart); $('#cart-close').addEventListener('click', closeCart); $('#backdrop').addEventListener('click', closeCart);
  $('#cart-items').addEventListener('click', event => { const plus = event.target.closest('[data-cart-plus]'), minus = event.target.closest('[data-cart-minus]'), remove = event.target.closest('[data-cart-remove]'); if (plus) cart[Number(plus.dataset.cartPlus)].qty = Math.min(20, cart[Number(plus.dataset.cartPlus)].qty + 1); if (minus) { const item = cart[Number(minus.dataset.cartMinus)]; item.qty--; if (item.qty <= 0) cart.splice(Number(minus.dataset.cartMinus),1); } if (remove) cart.splice(Number(remove.dataset.cartRemove),1); safeWrite('sylqera-cart-v2',cart); renderCart(); });
  $('#checkout-open').addEventListener('click', () => { if (!cart.length) { toast('Your bag is empty'); return; } closeCart(); openModal('checkout-modal'); });
  $('#checkout-form').addEventListener('submit', event => { event.preventDefault(); if (!cart.length) { closeModal($('#checkout-modal')); toast('Your bag is empty'); return; } const data = new FormData(event.currentTarget); const url = `https://wa.me/?text=${encodeURIComponent(checkoutMessage(data))}`; window.open(url,'_blank','noopener'); toast('Your order details are ready in WhatsApp'); });
  $$('[data-close-modal]').forEach(button => button.addEventListener('click', () => closeModal(button.closest('.modal-layer'))));
  $$('.modal-layer').forEach(layer => layer.addEventListener('click', event => { if (event.target === layer) closeModal(layer); }));
  $('#search-open').addEventListener('click', openSearch); $('#search-close').addEventListener('click', closeSearch); $('#search-input').addEventListener('input', event => renderSearch(event.target.value));
  $('#search-results').addEventListener('click', event => { const button = event.target.closest('[data-search-product]'); if (!button) return; closeSearch(); openProduct(button.dataset.searchProduct); });
  $$('.hero-dot').forEach(dot => dot.addEventListener('click', () => { setHero(Number(dot.dataset.hero)); startHero(); }));
  $('#ba-range').addEventListener('input', event => { $('#ba-frame').style.setProperty('--split', `${event.target.value}%`); });
  $$('.ritual-step').forEach(button => button.addEventListener('click', () => { setRitual(Number(button.dataset.ritual)); clearInterval(ritualTimer); ritualTimer = setInterval(() => setRitual(activeRitual+1), 5200); }));
  $('#review-next').addEventListener('click', () => setReview(activeReview+1)); $('#review-prev').addEventListener('click', () => setReview(activeReview-1));
  $('#review-open').addEventListener('click', () => { $('#review-product').innerHTML = products.map(p => `<option>${p.name}</option>`).join(''); openModal('review-modal'); });
  $('#review-form').addEventListener('submit', event => { event.preventDefault(); const data = new FormData(event.currentTarget); customerReviews.unshift({name:data.get('name'),product:data.get('product'),rating:Number(data.get('rating')),comment:data.get('comment')}); safeWrite('sylqera-reviews-v2',customerReviews); closeModal($('#review-modal')); event.currentTarget.reset(); toast('Thank you for sharing your experience'); });
  $('#newsletter-form').addEventListener('submit', event => { event.preventDefault(); toast('Thank you for joining the SYLQERA beauty letter'); event.currentTarget.reset(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeCart(); closeSearch(); $$('.modal-layer.open').forEach(closeModal); $('#main-nav').classList.remove('open'); } });

  // Reveal animation is optional; the page remains fully usable if IntersectionObserver is unavailable.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); } }), {threshold:.12});
    $$('.reveal').forEach(element => observer.observe(element));
  } else { $$('.reveal').forEach(element => element.classList.add('in')); }

  renderProducts(); renderCart(); setHero(0); setRitual(0); setReview(0); startHero();
  ritualTimer = setInterval(() => setRitual(activeRitual+1), 5600);
  reviewTimer = setInterval(() => setReview(activeReview+1), 7200);
})();
