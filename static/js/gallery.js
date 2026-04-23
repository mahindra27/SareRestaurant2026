/**
 * Gallery Component - Enhanced Interactive Image Gallery
 * Features: Lightbox, filtering, lazy loading, and animations
 */

class GalleryManager {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.options = {
            itemsPerPage: 12,
            animationDelay: 50,
            filterDuration: 300,
            ...options
        };

        this.currentFilter = 'all';
        this.currentPage = 1;
        this.items = [];

        this.init();
    }

    init() {
        this.items = Array.from(this.container.querySelectorAll('.gallery-item'));
        this.setupFilters();
        this.setupLightbox();
        this.setupLazyLoading();
        this.showInitialItems();
    }

    setupFilters() {
        const filterButtons = document.querySelectorAll('.gallery-filter-btn');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.filterGallery(button.dataset.filter);

                // Update active state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });
    }

    filterGallery(filter) {
        this.currentFilter = filter;
        this.currentPage = 1;

        this.items.forEach((item, index) => {
            const category = item.dataset.category;
            const shouldShow = filter === 'all' || category === filter;

            if (shouldShow) {
                setTimeout(() => {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                }, index * this.options.animationDelay);
            } else {
                item.style.animation = 'fadeOut 0.3s ease forwards';
                setTimeout(() => {
                    item.style.display = 'none';
                }, this.options.filterDuration);
            }
        });
    }

    setupLightbox() {
        // Initialize GLightbox if available
        if (typeof GLightbox !== 'undefined') {
            const lightbox = GLightbox({
                selector: '.gallery-item-link',
                touchNavigation: true,
                loop: true,
                autoplayVideos: true
            });
        }
    }

    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.add('loaded');
                            observer.unobserve(img);
                        }
                    }
                });
            });

            this.items.forEach(item => {
                const img = item.querySelector('img[data-src]');
                if (img) imageObserver.observe(img);
            });
        }
    }

    showInitialItems() {
        const itemsToShow = this.items.slice(0, this.options.itemsPerPage);
        itemsToShow.forEach((item, index) => {
            setTimeout(() => {
                item.style.display = 'block';
                item.style.opacity = '1';
            }, index * this.options.animationDelay);
        });

        // Hide remaining items
        this.items.slice(this.options.itemsPerPage).forEach(item => {
            item.style.display = 'none';
        });
    }

    loadMore() {
        const startIndex = this.currentPage * this.options.itemsPerPage;
        const endIndex = startIndex + this.options.itemsPerPage;
        const itemsToShow = this.items.slice(startIndex, endIndex);

        itemsToShow.forEach((item, index) => {
            setTimeout(() => {
                item.style.display = 'block';
                item.style.animation = 'fadeInUp 0.5s ease forwards';
            }, index * this.options.animationDelay);
        });

        this.currentPage++;

        // Hide load more button if all items are shown
        if (endIndex >= this.items.length) {
            const loadMoreBtn = document.querySelector('.gallery-load-more');
            if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        }
    }
}

/**
 * Gallery Masonry Layout
 */
class GalleryMasonry {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.init();
    }

    init() {
        this.layoutMasonry();
        window.addEventListener('resize', () => this.layoutMasonry());
    }

    layoutMasonry() {
        const items = Array.from(this.container.children);
        const columns = this.getColumnCount();
        const columnHeights = new Array(columns).fill(0);

        items.forEach(item => {
            const shortestColumn = columnHeights.indexOf(Math.min(...columnHeights));
            const left = (shortestColumn * 100) / columns;
            const top = columnHeights[shortestColumn];

            item.style.position = 'absolute';
            item.style.left = `${left}%`;
            item.style.top = `${top}px`;
            item.style.width = `${100 / columns}%`;

            columnHeights[shortestColumn] += item.offsetHeight + 20; // 20px gap
        });

        const maxHeight = Math.max(...columnHeights);
        this.container.style.height = `${maxHeight}px`;
    }

    getColumnCount() {
        const width = this.container.offsetWidth;
        if (width >= 1200) return 4;
        if (width >= 768) return 3;
        if (width >= 576) return 2;
        return 1;
    }
}

/**
 * Image Hover Effects
 */
class GalleryImageEffects {
    constructor() {
        this.init();
    }

    init() {
        const images = document.querySelectorAll('.gallery-item-img');

        images.forEach(img => {
            img.addEventListener('mouseenter', (e) => this.handleHover(e, true));
            img.addEventListener('mouseleave', (e) => this.handleHover(e, false));
            img.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        });
    }

    handleHover(event, isEntering) {
        const img = event.target;
        const overlay = img.nextElementSibling;

        if (isEntering) {
            img.style.transform = 'scale(1.1)';
            if (overlay) overlay.style.opacity = '1';
        } else {
            img.style.transform = 'scale(1)';
            if (overlay) overlay.style.opacity = '0';
        }
    }

    handleMouseMove(event) {
        const img = event.target;
        const rect = img.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        img.style.transform = `scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
}

// Initialize gallery components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize gallery manager
    if (document.getElementById('galleryContainer')) {
        const gallery = new GalleryManager('galleryContainer', {
            itemsPerPage: 12,
            animationDelay: 50
        });

        // Setup load more button
        const loadMoreBtn = document.querySelector('.gallery-load-more');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => gallery.loadMore());
        }
    }

    // Initialize image effects
    new GalleryImageEffects();

    // Initialize masonry layout (optional)
    if (document.getElementById('masonryGallery')) {
        new GalleryMasonry('masonryGallery');
    }
});
