// Scroll Reveal Animation
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach((reveal, index) => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}

// Initialize animations
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
    revealOnScroll();
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => preloader.classList.add('hidden'), 350);
        setTimeout(() => preloader.remove(), 1000);
    }
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Testimonials autoplay with pause on hover/drag
(function(){
    const slider = document.querySelector('.testimonials-slider');
    if (!slider) return;
    let autoplayId;
    const step = () => slider.scrollBy({ left: 320, behavior: 'smooth' });
    const resume = () => { autoplayId = setInterval(step, 3500); };
    const pause = () => { if (autoplayId) clearInterval(autoplayId); };
    resume();

    let isDown = false;
    let startX;
    let scrollLeft;

    const startDrag = (e) => {
        isDown = true;
        slider.classList.add('dragging');
        startX = (e.pageX || e.touches?.[0]?.pageX) - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        pause();
    };
    const endDrag = () => {
        isDown = false;
        slider.classList.remove('dragging');
        resume();
    };
    const moveDrag = (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = (e.pageX || e.touches?.[0]?.pageX) - slider.offsetLeft;
        const walk = (x - startX) * 1.2; // scroll-fast
        slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener('mouseenter', pause);
    slider.addEventListener('mouseleave', resume);
    slider.addEventListener('mousedown', startDrag);
    slider.addEventListener('mouseleave', endDrag);
    slider.addEventListener('mouseup', endDrag);
    slider.addEventListener('mousemove', moveDrag);
    slider.addEventListener('touchstart', startDrag, { passive: true });
    slider.addEventListener('touchend', endDrag);
    slider.addEventListener('touchmove', moveDrag, { passive: false });
})();

// Cart functionality
let cart = [];
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalAmount = document.getElementById('total-amount');
const closeBtn = document.querySelector('.close');
const checkoutBtn = document.getElementById('checkout-btn');

// Add to cart functionality
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.flavor-card');
        const item = {
            name: card.querySelector('h3').textContent,
            price: parseFloat(card.querySelector('.price').textContent.replace('$', '')),
            quantity: 1
        };
        addToCart(item);
    });
});

function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.name === item.name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(item);
    }
    updateCart();
    showCart();
}

function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items display
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-details">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)} x ${item.quantity}</span>
            </div>
            <div class="cart-item-total">
                <span>$${itemTotal.toFixed(2)}</span>
                <button class="remove-item" data-name="${item.name}">×</button>
            </div>
        `;
        cartItems.appendChild(itemElement);
    });

    totalAmount.textContent = total.toFixed(2);
}

// Remove item from cart
cartItems.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-item')) {
        const itemName = e.target.dataset.name;
        cart = cart.filter(item => item.name !== itemName);
        updateCart();
    }
});

// Show/hide cart modal
document.querySelector('a[href="#cart"]').addEventListener('click', (e) => {
    e.preventDefault();
    showCart();
});

function showCart() {
    cartModal.style.display = 'block';
}

closeBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Form submission
const deliveryForm = document.getElementById('delivery-form');

deliveryForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (cart.length === 0) {
        alert('Please add items to your cart before placing an order.');
        return;
    }

    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        instructions: document.getElementById('instructions').value,
        items: cart,
        total: parseFloat(totalAmount.textContent)
    };

    // Here you would typically send this data to a server
    console.log('Order submitted:', formData);
    alert('Thank you for your order! We will deliver your ice cream soon.');
    
    // Clear the cart and form
    cart = [];
    updateCart();
    deliveryForm.reset();
    cartModal.style.display = 'none';
});

// Checkout button
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    document.getElementById('order-form').scrollIntoView({ behavior: 'smooth' });
    cartModal.style.display = 'none';
});

// Testimonials Slider functionality (Drag to scroll)
const testimonialsSlider = document.querySelector('.testimonials-slider');
let isDown = false;
let startX;
let scrollLeft;

testimonialsSlider.addEventListener('mousedown', (e) => {
    isDown = true;
    testimonialsSlider.classList.add('active');
    startX = e.pageX - testimonialsSlider.offsetLeft;
    scrollLeft = testimonialsSlider.scrollLeft;
});

testimonialsSlider.addEventListener('mouseleave', () => {
    isDown = false;
    testimonialsSlider.classList.remove('active');
});

testimonialsSlider.addEventListener('mouseup', () => {
    isDown = false;
    testimonialsSlider.classList.remove('active');
});

testimonialsSlider.addEventListener('mousemove', (e) => {
    if (!isDown) return; // stop the fn from running
    e.preventDefault();
    const x = e.pageX - testimonialsSlider.offsetLeft;
    const walk = (x - startX) * 3; //scroll-fast
    testimonialsSlider.scrollLeft = scrollLeft - walk;
});

// Add touch events for mobile support
testimonialsSlider.addEventListener('touchstart', (e) => {
    isDown = true;
    testimonialsSlider.classList.add('active');
    startX = e.touches[0].pageX - testimonialsSlider.offsetLeft;
    scrollLeft = testimonialsSlider.scrollLeft;
});

testimonialsSlider.addEventListener('touchend', () => {
    isDown = false;
    testimonialsSlider.classList.remove('active');
});

testimonialsSlider.addEventListener('touchcancel', () => {
    isDown = false;
    testimonialsSlider.classList.remove('active');
});

testimonialsSlider.addEventListener('touchmove', (e) => {
    if (!isDown) return; // stop the fn from running
    e.preventDefault();
    const x = e.touches[0].pageX - testimonialsSlider.offsetLeft;
    const walk = (x - startX) * 3; //scroll-fast
    testimonialsSlider.scrollLeft = scrollLeft - walk;
});