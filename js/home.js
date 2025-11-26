// js/home.js
document.addEventListener('DOMContentLoaded', async () => {
    const featuredGrid = document.querySelector('.featured-grid');
    if (!featuredGrid) return;
    const courses = await getCourses();
    // Render 4 featured courses
    featuredGrid.innerHTML = courses.slice(0, 4).map(course => `
        <div class="course-card">
            <div class="card-img" style="background-image: url('${course.image}'); background-size: cover;"></div>
            <div class="card-content">
                <div class="badge">${course.bestseller ? 'Bestseller' : 'Popular'}</div>
                <h3 class="card-title">${course.title}</h3>
                <p class="card-author">${course.instructor}</p>
                <div class="card-rating">
                    <span>${course.rating}</span>
                    <i class="fas fa-star"></i>
                    <span>(${course.reviews})</span>
                </div>
                <div class="card-price">
                    $${course.price} <span class="old-price">$${course.oldPrice}</span>
                </div>
            </div>
        </div>
    `).join('');
});