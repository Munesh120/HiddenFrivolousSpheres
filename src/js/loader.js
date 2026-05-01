// ============================================
// PROFESSIONAL LOADING SPINNER
// ============================================

class PageLoader {
    constructor() {
        this.loaderHTML = null;
        this.init();
    }

    init() {
        // Create loader element
        this.createLoader();
        
        // Hide loader when page loads
        this.hideOnPageLoad();
        
        // Show loader on page navigation (for anchor links)
        this.bindNavigationEvents();
    }

    createLoader() {
        // Check if loader already exists
        if (document.querySelector('.loading-overlay')) return;
        
        // Create loader HTML
        this.loaderHTML = document.createElement('div');
        this.loaderHTML.className = 'loading-overlay';
        this.loaderHTML.id = 'pageLoader';
        this.loaderHTML.innerHTML = `
            <div class="loader-container">
                <div class="loader-logo">🎓</div>
                <div class="loader-spinner">
                    <div class="circle"></div>
                    <div class="circle2"></div>
                </div>
                <div class="loader-text">
                    Loading<span>.</span><span>.</span><span>.</span>
                </div>
                <div class="loader-progress">
                    <div class="loader-progress-bar"></div>
                </div>
                <div class="loader-subtitle">Pak eduToll</div>
            </div>
        `;
        
        document.body.appendChild(this.loaderHTML);
    }

    show() {
        const loader = document.getElementById('pageLoader');
        if (loader) {
            loader.classList.remove('hidden');
        }
    }

    hide() {
        const loader = document.getElementById('pageLoader');
        if (loader) {
            loader.classList.add('hidden');
        }
    }

    hideOnPageLoad() {
        // Hide loader when page is fully loaded
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.hide();
            }, 500); // Small delay for smooth transition
        });
    }

    bindNavigationEvents() {
        // Show loader when clicking on internal links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && !link.href.startsWith('javascript:') && !link.href.startsWith('#')) {
                // Check if it's internal link (same origin)
                if (link.href.startsWith(window.location.origin) || link.href.startsWith('/')) {
                    // Don't show loader for external links
                    if (!link.target || link.target !== '_blank') {
                        this.show();
                    }
                }
            }
        });
    }

    // Show loader with custom message
    showWithMessage(message) {
        const loader = document.getElementById('pageLoader');
        if (loader) {
            const textElement = loader.querySelector('.loader-text');
            if (textElement && message) {
                textElement.innerHTML = message;
            }
            loader.classList.remove('hidden');
        }
    }

    // Hide loader and reset message
    hideAndReset() {
        const loader = document.getElementById('pageLoader');
        if (loader) {
            const textElement = loader.querySelector('.loader-text');
            if (textElement) {
                textElement.innerHTML = 'Loading<span>.</span><span>.</span><span>.</span>';
            }
            loader.classList.add('hidden');
        }
    }
}

// Initialize loader when DOM is ready
const pageLoader = new PageLoader();

// For AJAX/Fetch requests, show loader
function showLoader() {
    pageLoader.show();
}

function hideLoader() {
    pageLoader.hide();
}

// For form submissions
function showLoaderWithMessage(message) {
    pageLoader.showWithMessage(message);
}