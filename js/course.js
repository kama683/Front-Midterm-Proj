// js/course.js
function generateStarHTML(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = stars.length; i < 5 * 25; i += 25) { // 5 * 25, чтобы получить количество символов в <i>
        stars += '<i class="far fa-star"></i>';
    }
    // Простой способ для 5 иконок (лучше для чистоты кода)
    let starIcons = '';
    for (let i = 1; i <= 5; i++) {
        if (rating >= i) {
            starIcons += '<i class="fas fa-star"></i>';
        } else if (rating >= i - 0.5) {
            starIcons += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starIcons += '<i class="far fa-star"></i>';
        }
    }
    return starIcons;
}
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Получаем ID курса из URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('id');
    if (!courseId) {
        document.querySelector('.container').innerHTML = '<h1>Error: Course ID not provided.</h1>';
        return;
    }
    // 2. Ищем курс по ID в данных (COURSES_DATA доступна благодаря data.js)
    const allCourses = await getCourses(); // getCourses() из main.js
    const course = allCourses.find(c => c.id == courseId);
    if (!course) {
        document.querySelector('.container').innerHTML = '<h1>Error: Course not found.</h1>';
        return;
    }
    // 3. Заполняем элементы страницы данными курса
    // Обновление заголовка страницы (вкладка браузера)
    document.title = `${course.title} - LearnHub`;
    // A. Hero Section (Темная шапка)
    document.querySelector('.hero-content h1').innerText = course.title;
    document.querySelector('.hero-content p').innerText = course.description;
    // Мета информация
    document.querySelector('.hero-content .hero-meta span:nth-child(2)').innerText = course.rating.toFixed(1);
    document.querySelector('.hero-content .hero-meta a').innerText = `(${course.reviews.toLocaleString()} reviews)`;
    document.querySelector('.hero-content .hero-meta div:nth-child(2)').innerHTML = `<i class="fas fa-user-friends"></i> ${course.reviews + 1000} students`; // Просто добавляем студентов
    document.querySelector('.hero-content .hero-meta div:nth-child(3)').innerHTML = `<i class="far fa-clock"></i> ${course.hours} hours`;
    // B. Sidebar Card (Плавающая карточка)
    document.querySelector('.course-sidebar .sidebar-price').innerHTML = `$${course.price.toFixed(2)} <span class="sidebar-old">$${course.oldPrice.toFixed(2)}</span>`;
    document.querySelector('.course-sidebar .preview-img').style.backgroundImage = `url(${course.image})`;
    // C. What You'll Learn (Чему вы научитесь)
    const learnGrid = document.querySelector('.learn-grid');
    learnGrid.innerHTML = course.learn.map(item => `<div class="learn-item"><i class="fas fa-check"></i> ${item}</div>`).join('');
    // D. Requirements (Требования)
    const requirementsList = document.querySelector('#requirements-list'); // Добавьте id="requirements-list" в course.html
    requirementsList.innerHTML = course.requirements.map(item => `<li>${item}</li>`).join('');
    // E. Course Content (Секции) - Заполним для примера
    document.querySelector('.course-main-content .course-main').style.maxWidth = '100%'; // Фикс для десктопа
    document.querySelector('.accordion-item .accordion-header span').innerText = `Module 1: Getting Started (${course.sections} sections)`;
    // F. About This Course (Описание)
    document.querySelector('#course-description').innerText = course.description; // Добавьте id="course-description" в course.html
    // G. Instructor (Преподаватель)
    document.querySelector('.instructor-card .instructor-avatar').src = `https://randomuser.me/api/portraits/men/${course.id}.jpg`; // Используем ID для уникального аватара
    document.querySelector('.instructor-card a').innerText = course.instructor;
    // H. Enrollment Button (Кнопка записи)
    document.querySelector('.btn-enroll').onclick = () => {
        window.addToCart(); // Добавляем в корзину
        document.getElementById('enrollModal').style.display = 'flex';
    };
    // --- Логика аккордеонов ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            content.classList.toggle('active');
            const icon = header.querySelector('i');
            icon.classList.toggle('fa-chevron-down');
            icon.classList.toggle('fa-chevron-up');
        });
    });
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            content.classList.toggle('active');
            const icon = header.querySelector('i');
            icon.classList.toggle('fa-chevron-down');
            icon.classList.toggle('fa-chevron-up');
        });
    });
    // --- Логика модального окна (оставлена без изменений) ---
    const modal = document.getElementById('enrollModal');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('paymentForm');
    if (modal) {
        closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
        modal.addEventListener('click', (e) => { if (e.target === modal) { modal.style.display = 'none'; } });
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Processing...";
            setTimeout(() => {
                alert(`You have successfully enrolled in: ${course.title}!`);
                modal.style.display = 'none';
                btn.innerText = originalText;
                form.reset();
            }, 1500);
        });
    }
});