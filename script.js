// script.js for ecom.html
// Handles menu toggle, product modal, add to cart, and interactive product cards

document.addEventListener('DOMContentLoaded', function() 
{
    // Menu toggle
    var menuItems = document.getElementById('menuItems'); // <-- use correct id (lowercase 'm')
    if (menuItems) {
        menuItems.style.maxHeight = '0px';
        window.menutoggle = function()
        {
            if (menuItems.style.maxHeight === '0px') {
                menuItems.style.maxHeight = '200px';
            }
            else {
                menuItems.style.maxHeight = '0px';
            }
        };
    }

    // Modal logic
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = '<div class="modal-content"><span class="close-modal">&times;</span><div class="modal-body"></div></div>';
    document.body.appendChild(modal);
    const modalBody = modal.querySelector('.modal-body');
    const closeModal = modal.querySelector('.close-modal');
    closeModal.onclick = () => { modal.style.display = 'none'; };
    window.onclick = function(event) { if (event.target === modal) modal.style.display = 'none'; };

    // View Details
    document.querySelectorAll('.view-details-btn').forEach(btn => 
    {
        btn.addEventListener('click', function()
        {
            const name = btn.getAttribute('data-name') || '';
            const price = btn.getAttribute('data-price') || '';
            const desc = btn.getAttribute('data-desc') || '';
            const rawImg = btn.getAttribute('data-img') || '';

            // Normalize image path: convert backslashes -> forward slashes
            let img = rawImg.replace(/\\/g, '/').trim();

            // If absolute Windows path or absolute server path, use filename from images/ folder
            if (/^[A-Za-z]:\//.test(img) || img.startsWith('/')) {
                const filename = img.split('/').pop();
                img = `images/${filename}`;
            }

            // Fallback placeholder if no image found
            if (!img) img = 'images/placeholder.png';

            modalBody.innerHTML = `
                <img src="${img}" onerror="this.src='images/placeholder.png'" style="width:100%;border-radius:8px;margin-bottom:16px;" alt="${name}">
                <h2 style="color:#e74c3c;">${name}</h2>
                <p>${desc}</p>
                <p style="font-weight:700;">${price}</p>
            `;
            modal.style.display = 'flex';
        });
    });

    // Add to Cart
    let cart = [];
    document.querySelectorAll('.add-cart-btn').forEach(btn =>
    {
        if (!btn.classList.contains('view-details-btn')) {
            btn.addEventListener('click', function() {
                const name = btn.getAttribute('data-name');
                const price = btn.getAttribute('data-price');
                cart.push({name, price});
                btn.textContent = 'Added!';
                setTimeout(() => { btn.textContent = 'Add to Cart'; }, 1200);
                // Show cart popup
                showCartPopup(name, price);
            });
        }
    });

    // Cart popup logic
    function showCartPopup(name, price) {
        let cartPopup = document.getElementById('cart-popup');
        if (!cartPopup) {
            cartPopup = document.createElement('div');
            cartPopup.id = 'cart-popup';
            cartPopup.style.position = 'fixed';
            cartPopup.style.bottom = '40px';
            cartPopup.style.right = '40px';
            cartPopup.style.background = '#e74c3c';
            cartPopup.style.color = '#fff';
            cartPopup.style.padding = '18px 32px';
            cartPopup.style.borderRadius = '12px';
            cartPopup.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
            cartPopup.style.fontSize = '1.1rem';
            cartPopup.style.zIndex = '2000';
            cartPopup.style.display = 'none';
            document.body.appendChild(cartPopup);
        }
        // Use template literal for popup content
        cartPopup.innerHTML = `<strong>Added to Cart:</strong><br>${name} - ${price}`;
        cartPopup.style.display = 'block';
        setTimeout(() => { cartPopup.style.display = 'none'; }, 1800);
    }
});