// js/category.js
document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.querySelector('.courses-grid');
    const priceRange = document.getElementById('priceRange');
    const priceDisplay = document.getElementById('priceDisplay');
    let allCourses = await getCourses();
    function renderCourses(courses) {
        grid.innerHTML = courses.map(course => `
             <a href="course.html" class="course-card">
                <div class="card-img" style="background-image: url('${course.image}'); background-size: cover;"></div>
                <div class="card-content">
                    <h3 class="card-title">${course.title}</h3>
                    <p class="card-author">${course.instructor}</p>
                    <div class="card-rating">
                        <span>${course.rating}</span> <i class="fas fa-star"></i>
                        <span style="color: #6A6F73; font-weight: 400;">(${course.reviews})</span>
                    </div>
                    <div class="card-price">
                        $${course.price}
                    </div>
                </div>
            </a>
        `).join('');
    }
    // Initial Render
    renderCourses(allCourses);
    // Filter Logic: Price Slider
    if (priceRange) {
        priceRange.addEventListener('input', (e) => {
            const maxPrice = e.target.value;
            priceDisplay.innerText = `$${maxPrice}`;
            const filtered = allCourses.filter(c => c.price <= maxPrice);
            renderCourses(filtered);
        });
    }
});