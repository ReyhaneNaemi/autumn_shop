/* =========================================================
   🎯 CART DRAWER (مدیریت سبد خرید)
   ========================================================= */

export function initCart() {
    const cartData = JSON.parse(localStorage.getItem('autumn_cart')) || [];
    updateCartUI(cartData);
}

// 🎯 باز و بسته کردن کشو
document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-cart-toggle]');
    const closeBtn = e.target.closest('[data-cart-close]');
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.querySelector('.cart-drawer-overlay');
    
    if (toggleBtn) {
        drawer.classList.add('is-active');
        overlay.classList.add('is-active');
        document.body.style.overflow = 'hidden'; // جلوگیری از اسکرول پشت
    }
    
    if (closeBtn) {
        drawer.classList.remove('is-active');
        overlay.classList.remove('is-active');
        document.body.style.overflow = '';
    }
});

// 🎯 اضافه کردن محصول به سبد
document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (!btn || btn.disabled) return;
    
    const productId = btn.dataset.addToCart;
    // پیدا کردن اطلاعات محصول از روی کارت
    const card = btn.closest('.card');
    const title = card.querySelector('.card__title')?.innerText || 'محصول ناشناس';
    const priceText = card.querySelector('.card__price strong')?.innerText || '0 تومان';
    const img = card.querySelector('.card__media img')?.src || '';
    const price = parseInt(priceText.replace(/[^\d]/g, '')) || 0;
    
    // ذخیره در localStorage
    let cart = JSON.parse(localStorage.getItem('autumn_cart')) || [];
    
    // چک کن آیا این محصول از قبل هست؟
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({
            id: productId,
            title: title,
            price: price,
            img: img,
            qty: 1
        });
    }
    
    localStorage.setItem('autumn_cart', JSON.stringify(cart));
    
    // آپدیت UI
    updateCartUI(cart);
});

// 🎯 حذف محصول از سبد
document.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.cart-item__remove');
    if (!removeBtn) return;
    
    const productId = removeBtn.dataset.id;
    let cart = JSON.parse(localStorage.getItem('autumn_cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('autumn_cart', JSON.stringify(cart));
    
    updateCartUI(cart);
});

// 🎯 آپدیت کردن ظاهر سبد
function updateCartUI(cart) {
    const badge = document.querySelector('[data-cart-count]');
    const itemsList = document.getElementById('cart-items');
    const emptyState = document.getElementById('cart-empty');
    const totalPriceEl = document.getElementById('cart-total-price');
    
    if (!itemsList) return;
    
    // آپدیت عدد هدر
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        badge.textContent = totalItems;
    }
    
    // آپدیت لیست
    itemsList.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
    } else {
        if (emptyState) emptyState.style.display = 'none';
        
        cart.forEach(item => {
            total += item.price * item.qty;
            
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <img src="${item.img}" alt="${item.title}" class="cart-item__img">
                <div class="cart-item__info">
                    <div class="cart-item__title">${item.title}</div>
                    <div class="cart-item__price">${item.price.toLocaleString('fa-IR')} تومان (${item.qty} عدد)</div>
                </div>
                <button class="cart-item__remove" data-id="${item.id}" aria-label="حذف">
                    <i class="fa fa-trash"></i>
                </button>
            `;
            itemsList.appendChild(li);
        });
    }
    
    // آپدیت قیمت کل
    if (totalPriceEl) {
        totalPriceEl.textContent = total.toLocaleString('fa-IR') + ' تومان';
    }
}