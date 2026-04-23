/**
 * Menu Component - Interactive Food Menu with Carousel
 * Progressive disclosure and smooth interactions
 */

class MenuCarousel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.currentIndex = 0;
        this.items = [];
        this.autoPlayInterval = null;
        this.init();
    }

    init() {
        this.setupCarousel();
        this.attachEventListeners();
        this.startAutoPlay();
    }

    setupCarousel() {
        const items = this.container.querySelectorAll('.menu-carousel-item');
        this.items = Array.from(items);
        this.updateCarousel();
    }

    attachEventListeners() {
        const prevBtn = this.container.querySelector('.carousel-prev');
        const nextBtn = this.container.querySelector('.carousel-next');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prev());
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.next());
        }

        // Touch support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        this.container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        this.container.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        });

        const handleSwipe = () => {
            if (touchEndX < touchStartX - 50) this.next();
            if (touchEndX > touchStartX + 50) this.prev();
        };
        this.handleSwipe = handleSwipe;
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.items.length;
        this.updateCarousel();
        this.resetAutoPlay();
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
        this.updateCarousel();
        this.resetAutoPlay();
    }

    updateCarousel() {
        this.items.forEach((item, index) => {
            item.classList.remove('active', 'prev', 'next');

            if (index === this.currentIndex) {
                item.classList.add('active');
            } else if (index === (this.currentIndex - 1 + this.items.length) % this.items.length) {
                item.classList.add('prev');
            } else if (index === (this.currentIndex + 1) % this.items.length) {
                item.classList.add('next');
            }
        });
    }

    startAutoPlay(interval = 5000) {
        this.autoPlayInterval = setInterval(() => this.next(), interval);
    }

    resetAutoPlay() {
        clearInterval(this.autoPlayInterval);
        this.startAutoPlay();
    }

    stopAutoPlay() {
        clearInterval(this.autoPlayInterval);
    }
}

/**
 * Menu Filter System
 */
class MenuFilter {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.init();
    }

    init() {
        const filterButtons = this.container.querySelectorAll('.filter-btn');
        const menuItems = this.container.querySelectorAll('.menu-item-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;

                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Filter items with animation
                menuItems.forEach(item => {
                    const category = item.dataset.category;

                    if (filter === 'all' || category === filter) {
                        item.style.animation = 'fadeInUp 0.5s ease';
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.animation = '';
                        }, 500);
                    } else {
                        item.style.animation = 'fadeOut 0.3s ease';
                        setTimeout(() => {
                            item.style.display = 'none';
                            item.style.animation = '';
                        }, 300);
                    }
                });
            });
        });
    }
}

/**
 * Menu Item Modal/Details
 */
class MenuItemModal {
    constructor() {
        this.modal = null;
        this.init();
    }

    init() {
        // Create modal structure if it doesn't exist
        if (!document.getElementById('menuItemModal')) {
            this.createModal();
        }

        this.modal = new bootstrap.Modal(document.getElementById('menuItemModal'));
        this.attachEventListeners();
    }

    createModal() {
        const modalHTML = `
            <div class="modal fade" id="menuItemModal" tabindex="-1" aria-labelledby="menuItemModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered modal-lg">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title" id="menuItemModalLabel">Dish Details</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-6">
                                    <img id="modalImage" src="" alt="" class="img-fluid rounded">
                                </div>
                                <div class="col-md-6">
                                    <h3 id="modalTitle"></h3>
                                    <p id="modalDescription" class="text-muted"></p>
                                    <p class="h4 text-primary" id="modalPrice"></p>
                                    <div id="modalIngredients" class="mt-3"></div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer border-0">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <a href="https://wa.me/60166363775" class="btn btn-success" target="_blank">
                                <i class="fab fa-whatsapp me-2"></i>Order via WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    attachEventListeners() {
        document.querySelectorAll('.menu-item-trigger').forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const itemData = JSON.parse(trigger.dataset.item);
                this.show(itemData);
            });
        });
    }

    show(itemData) {
        document.getElementById('modalImage').src = itemData.image || '';
        document.getElementById('modalTitle').textContent = itemData.name || '';
        document.getElementById('modalDescription').textContent = itemData.description || '';
        document.getElementById('modalPrice').textContent = itemData.price || '';

        const ingredientsContainer = document.getElementById('modalIngredients');
        if (itemData.ingredients && itemData.ingredients.length) {
            ingredientsContainer.innerHTML = `
                <h6>Ingredients:</h6>
                <ul class="list-unstyled">
                    ${itemData.ingredients.map(ing => `<li><i class="fas fa-check-circle text-success me-2"></i>${ing}</li>`).join('')}
                </ul>
            `;
        }

        this.modal.show();
    }
}

/**
 * Progressive Menu Loading
 */
class ProgressiveMenuLoader {
    constructor(containerId, itemsPerLoad = 6) {
        this.container = document.getElementById(containerId);
        this.itemsPerLoad = itemsPerLoad;
        this.currentlyLoaded = 0;
        this.allItems = [];

        if (this.container) {
            this.init();
        }
    }

    init() {
        this.allItems = Array.from(this.container.querySelectorAll('.menu-item-card'));
        this.hideAllItems();
        this.loadMore();
        this.attachLoadMoreButton();
    }

    hideAllItems() {
        this.allItems.forEach(item => item.style.display = 'none');
    }

    loadMore() {
        const itemsToShow = this.allItems.slice(
            this.currentlyLoaded,
            this.currentlyLoaded + this.itemsPerLoad
        );

        itemsToShow.forEach((item, index) => {
            setTimeout(() => {
                item.style.display = 'block';
                item.style.animation = 'fadeInUp 0.5s ease forwards';
            }, index * 100);
        });

        this.currentlyLoaded += itemsToShow.length;

        if (this.currentlyLoaded >= this.allItems.length) {
            const loadMoreBtn = document.querySelector('.load-more-btn');
            if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        }
    }

    attachLoadMoreButton() {
        const loadMoreBtn = document.querySelector('.load-more-btn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => this.loadMore());
        }
    }
}

// Initialize menu components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize carousel if present
    if (document.getElementById('featuredMenuCarousel')) {
        new MenuCarousel('featuredMenuCarousel');
    }

    // Initialize filter if present
    if (document.getElementById('menuFilterContainer')) {
        new MenuFilter('menuFilterContainer');
    }

    // Initialize modal
    new MenuItemModal();

    // Initialize progressive loader if present
    if (document.getElementById('menuItemsContainer')) {
        new ProgressiveMenuLoader('menuItemsContainer', 9);
    }
});
