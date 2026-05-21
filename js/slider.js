const HERO_PRODUCTS_IDS = [1, 2, 3]; // Specific products for the slider

/**
 * Initialize the slider
 */
async function initSlider() {
    const sliderSection = document.getElementById('hero-slider');
    if (!sliderSection) return;

    sliderSection.innerHTML = '<p style="text-align:center; padding: 2rem;">Loading featured products...</p>';

    try {
        const products = await Promise.all(HERO_PRODUCTS_IDS.map(id => getProductById(id)));
        const validProducts = products.filter(p => p !== null);

        if (validProducts.length > 0) {
            renderSlider(sliderSection, validProducts);
            setupSliderLogic();
        } else {
            sliderSection.innerHTML = '<p style="text-align:center; padding: 2rem;">Failed to load products index.</p>';
        }
    } catch (error) {
        console.error("Slider initialization failed:", error);
    }
}

/**
 * Render slider HTML
 */
function renderSlider(container, products) {
    container.innerHTML = `
        <div class="slider-container" id="slider-track">
            ${products.map(product => `
                <div class="slide">
                    <div class="slide-content">
                        <span class="product-category" style="color: var(--primary-color); font-weight: 700;">${product.category}</span>
                        <h2>${product.title.split(' ').slice(0, 3).join(' ')}</h2>
                        <p>${product.description.slice(0, 100)}...</p>
                        <a href="product-details.html?id=${product.id}" class="btn btn-primary">Shop Now</a>
                    </div>
                    <img src="${product.image}" alt="${product.title}" class="slide-image">
                </div>
            `).join('')}
        </div>
        <button class="carousel-btn carousel-btn-prev" id="prev-slide" aria-label="Previous slide">❮</button>
        <button class="carousel-btn carousel-btn-next" id="next-slide" aria-label="Next slide">❯</button>
    `;
}


/**
 * Handle slider transitions
 */
function setupSliderLogic() {
    const track = document.getElementById('slider-track');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    const slides = document.querySelectorAll('.slide');

    if (!track || !prevBtn || !nextBtn || slides.length === 0) return;

    let currentIndex = 0;

    const totalSlides = slides.length;

    function updateSlider() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    // Auto slide
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    }, 5000);
}

// Auto-init if on home page
initSlider();
