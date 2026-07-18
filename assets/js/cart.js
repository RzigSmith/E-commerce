// Gestion du Panier (Cart Logic) - Boréal

// 1. Initialisation de l'état du panier à partir du localStorage
let cart = JSON.parse(localStorage.getItem('boreal_cart')) || [];

// 2. Attendre que le DOM soit chargé pour injecter le panier et lier les événements
document.addEventListener('DOMContentLoaded', () => {
    injectCartDrawerHTML();
    updateCartCountBadge();
    bindCartEvents();
});

// Injection dynamique du tiroir panier (Cart Drawer) et de l'overlay dans le body
function injectCartDrawerHTML() {
    // Si le panier est déjà présent, ne rien faire
    if (document.getElementById('cartDrawerOverlay')) return;

    const cartHtml = `
        <div class="cart-drawer-overlay" id="cartDrawerOverlay"></div>
        <div class="cart-drawer" id="cartDrawer">
            <div class="cart-header">
                <h3>Mon Panier</h3>
                <button class="cart-close-btn" id="cartCloseBtn">&times;</button>
            </div>
            <div class="cart-items-container" id="cartItemsContainer">
                <!-- Les articles seront insérés ici dynamiquement -->
            </div>
            <div class="cart-footer">
                <div class="cart-total-row">
                    <span>Total</span>
                    <span class="cart-total-price" id="cartTotalPrice">0 $</span>
                </div>
                <button class="checkout-btn" onclick="checkout()">Passer la commande</button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', cartHtml);
}

// Liaison des événements d'ouverture/fermeture du panier
function bindCartEvents() {
    const panierIcon = document.querySelector('.panierIcon');
    const overlay = document.getElementById('cartDrawerOverlay');
    const closeBtn = document.getElementById('cartCloseBtn');

    if (panierIcon) {
        panierIcon.addEventListener('click', (e) => {
            e.preventDefault();
            openCart();
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeCart);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeCart);
    }
}

// Ouvrir le panier
function openCart() {
    document.getElementById('cartDrawerOverlay').classList.add('open');
    document.getElementById('cartDrawer').classList.add('open');
    renderCart();
}

// Fermer le panier
function closeCart() {
    document.getElementById('cartDrawerOverlay').classList.remove('open');
    document.getElementById('cartDrawer').classList.remove('open');
}

// Sauvegarder le panier dans localStorage et mettre à jour l'affichage
function saveCart() {
    localStorage.setI9tem('boreal_cart', JSON.stringify(cart));
    updateCartCountBadge();
    renderCart();
}

// Mettre à jour le badge du nombre d'articles
function updateCartCountBadge() {
    let totalItems = 0;
    cart.forEach(item => {
        totalItems += item.quantity;
    });

    const panierIcon = document.querySelector('.panierIcon');
    if (panierIcon) {
        // Enlever le badge existant s'il y en a un
        let badge = panierIcon.querySelector('.cart-count');
        if (badge) {
            badge.textContent = totalItems;
        } else {
            // Créer le badge s'il n'existe pas
            badge = document.createElement('span');
            badge.className = 'cart-count';
            badge.textContent = totalItems;
            panierIcon.appendChild(badge);
        }

        // Cacher le badge si le panier est vide
        if (totalItems === 0) {
            badge.style.display = 'none';
        } else {
            badge.style.display = 'flex';
        }
    }
}

// Ajouter un produit au panier
function addToCart(productId, size = 'M', quantity = 1) {
    // Vérifier si le produit existe dans le catalogue
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Chercher si l'article avec la même taille est déjà dans le panier
    const existingItem = cart.find(item => item.id === productId && item.size === size);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: quantity
        });
    }

    saveCart();
    openCart(); // Ouvrir le panier pour montrer l'article ajouté
}

// Retirer un produit du panier
function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart();
}

// Changer la quantité d'un article
function changeQuantity(productId, size, change) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId, size);
        } else {
            saveCart();
        }
    }
}

// Afficher le panier dans le drawer
function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const totalPriceEl = document.getElementById('cartTotalPrice');

    if (!container) return;

    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p class="cart-empty-message">Votre panier est vide.</p>';
        if (totalPriceEl) totalPriceEl.textContent = '0 $';
        return;
    }

    let totalPrice = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;

        const itemHtml = `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div>
                        <h4 class="cart-item-title">${item.name}</h4>
                        <p class="cart-item-size">Taille : ${item.size}</p>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button class="quantity-btn" onclick="changeQuantity(${item.id}, '${item.size}', -1)">-</button>
                            <span class="quantity-val">${item.quantity}</span>
                            <button class="quantity-btn" onclick="changeQuantity(${item.id}, '${item.size}', 1)">+</button>
                        </div>
                        <span class="cart-item-price">${item.price} $</span>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id}, '${item.size}')">Supprimer</button>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', itemHtml);
    });

    if (totalPriceEl) {
        totalPriceEl.textContent = `${totalPrice} $`;
    }
}

// Passer la commande (Simulation simple)
function checkout() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }
    alert("Merci pour votre commande ! (Simulation de paiement)");
    cart = [];
    saveCart();
    closeCart();
}
