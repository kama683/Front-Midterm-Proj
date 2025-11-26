// js/main.js
// js/main.js (Обновленная функция createCourseCard)
// ... (Остальной код main.js) ...
function createCourseCard(course) {
    const card = document.createElement('a'); // Изменяем div на 'a' для ссылки
    // Важно: теперь мы используем course.id в ссылке
    card.href = `course.html?id=${course.id}`; 
    card.classList.add('course-card');
    // ... (Создание элемента изображения, заголовка, автора, рейтинга и цены остается прежним) ...
    const ratingStars = generateStarHTML(course.rating);
    const badge = course.bestseller ? `<span class="badge">Bestseller</span>` : '';
    card.innerHTML = `
        <img src="${course.image}" alt="${course.title}" class="card-img">
        <div class="card-content">
            ${badge}
            <div class="card-title">${course.title}</div>
            <div class="card-author">${course.instructor}</div>
            <div class="card-rating">
                <span style="color: #b4690e;">${course.rating.toFixed(1)}</span>
                ${ratingStars}
                <span style="font-weight: 400; color: var(--text-gray);">(${Math.round(course.reviews / 1000)}k)</span>
            </div>
            <div class="card-price">
                $${course.price.toFixed(2)}
                <span class="old-price">$${course.oldPrice.toFixed(2)}</span>
            </div>
        </div>
    `;
    return card;
}
// ... (Остальной код main.js) ...
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
    // Header Search logging
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                console.log('Searching for:', searchInput.value);
                alert(`Searching for: ${searchInput.value}`);
            }
        });
    }
    // Cart Count Management (Basic)
    const cartCountElement = document.querySelector('.cart-count');
    let cartItemCount = localStorage.getItem('cartItemCount') ? parseInt(localStorage.getItem('cartItemCount')) : 0;
    function updateCartCount() {
        cartCountElement.innerText = cartItemCount;
        localStorage.setItem('cartItemCount', cartItemCount);
        // Only show if items are in cart
        if (cartItemCount > 0) {
            cartCountElement.style.display = 'block';
        } else {
            cartCountElement.style.display = 'none';
        }
    }
    updateCartCount(); // Initialize cart count on load
    // You can add a function to increment the cart from anywhere:
    window.addToCart = () => {
        cartItemCount++;
        updateCartCount();
        console.log('Item added to cart. Total items:', cartItemCount);
    };
    // Example of using addToCart (e.g., from course.html)
    // document.querySelector('.btn-enroll')?.addEventListener('click', () => {
    //     window.addToCart();
    // });
});
// Helper: Get data from local variable instead of fetch
async function getCourses() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(COURSES_DATA);
        }, 300); // 300мс задержка, чтобы увидеть эффект загрузки
    });
}