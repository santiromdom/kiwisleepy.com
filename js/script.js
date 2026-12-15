// ==================== MENÚ HAMBURGUESA ====================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-menu');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }
});

// ==================== ANIMACIONES AL SCROLL ====================
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .banner-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==================== SMOOTH SCROLL PARA NAVEGACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ==================== SCROLL REVEAL PARA NAV ====================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    }
});

// ==================== GALERÍA INTERACTIVA ====================
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// ==================== MODAL PARA IMÁGENES ====================
function openModal(imgElement) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    
    if (modal && modalImage && imgElement) {
        modalImage.src = imgElement.src;
        modalImage.alt = imgElement.alt;
        modal.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Cerrar modal al presionar Escape o click en fondo
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('imageModal');
    
    if (modal) {
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeModal();
            }
        });

        modal.addEventListener('click', function(event) {
            if (event.target === modal || event.target.classList.contains('modal-close')) {
                closeModal();
            }
        });
    }
});

// ==================== INTERNATIONALIZATION (i18n) ====================
function translatePage(lang) {
    if (typeof translations === 'undefined') return;
    
    // Translate text content
    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const key = elem.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            elem.innerHTML = translations[lang][key];
        }
    });

    // Translate href links (like legal page links)
    document.querySelectorAll('[data-i18n-href]').forEach(elem => {
        const key = elem.getAttribute('data-i18n-href');
        if (translations[lang] && translations[lang][key]) {
            elem.setAttribute('href', translations[lang][key]);
        }
    });

    // Translate image sources
    document.querySelectorAll('[data-i18n-src]').forEach(elem => {
        const key = elem.getAttribute('data-i18n-src');
        if (translations[lang] && translations[lang][key]) {
            elem.setAttribute('src', translations[lang][key]);
        }
    });

    // Translate image alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(elem => {
        const key = elem.getAttribute('data-i18n-alt');
        if (translations[lang] && translations[lang][key]) {
            elem.setAttribute('alt', translations[lang][key]);
        }
    });

    // Translate metadata
    if (translations[lang]) {
        if (translations[lang]['meta.title']) {
            document.title = translations[lang]['meta.title'];
            const ogTitle = document.querySelector('meta[property="og:title"]');
            if (ogTitle) ogTitle.setAttribute('content', translations[lang]['meta.title']);
            const twTitle = document.querySelector('meta[name="twitter:title"]');
            if (twTitle) twTitle.setAttribute('content', translations[lang]['meta.title']);
        }
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && translations[lang]['meta.description']) {
            metaDesc.setAttribute('content', translations[lang]['meta.description']);
            const ogDesc = document.querySelector('meta[property="og:description"]');
            if (ogDesc) ogDesc.setAttribute('content', translations[lang]['meta.description']);
            const twDesc = document.querySelector('meta[name="twitter:description"]');
            if (twDesc) twDesc.setAttribute('content', translations[lang]['meta.description']);
        }
    }

    // Update HTML lang attribute
    document.documentElement.setAttribute('lang', lang);
}

function changeLanguage(lang) {
    // Smooth transition
    document.body.style.opacity = '0';
    setTimeout(() => {
        translatePage(lang);
        
        // Update active class on buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Persist language choice
        localStorage.setItem('preferred-lang', lang);
        
        // Fade back in
        document.body.style.opacity = '1';
    }, 150);
}

// Check current page filename
function getCurrentPage() {
    const path = window.location.pathname;
    let page = path.substring(path.lastIndexOf('/') + 1);
    // Fix for root paths
    if (!page) {
        page = 'index.html';
    }
    return page;
}

// Map of static pages and their translations
const staticPagesMap = {
    'index': {
        'es': 'index-es.html',
        'en': 'index-en.html',
        'fr': 'index-fr.html',
        'it': 'index-it.html',
        'pt': 'index-pt.html',
        'de': 'index-de.html'
    },
    'privacy': {
        'es': 'politica-de-privacidad.html',
        'en': 'privacy-policy.html',
        'fr': 'privacy-policy.html',
        'it': 'privacy-policy.html',
        'pt': 'privacy-policy.html',
        'de': 'privacy-policy.html'
    },
    'terms': {
        'es': 'terminos-y-condiciones.html',
        'en': 'terms-and-conditions.html',
        'fr': 'terms-and-conditions.html',
        'it': 'terms-and-conditions.html',
        'pt': 'terms-and-conditions.html',
        'de': 'terms-and-conditions.html'
    },
    'blog': {
        'es': 'blog.html',
        'en': 'blog-en.html',
        'fr': 'blog-fr.html',
        'it': 'blog-it.html',
        'pt': 'blog-pt.html',
        'de': 'blog-de.html'
    },
    'lullabies': {
        'es': 'como-las-nanas-calman-a-los-bebes.html',
        'en': 'how-lullabies-calm-babies.html',
        'fr': 'how-lullabies-calm-babies-fr.html',
        'it': 'how-lullabies-calm-babies-it.html',
        'pt': 'how-lullabies-calm-babies-pt.html',
        'de': 'how-lullabies-calm-babies-de.html'
    },
    'routine': {
        'es': 'rutina-de-sueno-y-regresion.html',
        'en': 'sleep-routine-and-regression.html',
        'fr': 'sleep-routine-and-regression-fr.html',
        'it': 'sleep-routine-and-regression-it.html',
        'pt': 'sleep-routine-and-regression-pt.html',
        'de': 'sleep-routine-and-regression-de.html'
    },
    'noise': {
        'es': 'ruido-blanco-y-canciones-de-cuna.html',
        'en': 'white-noise-and-lullabies.html',
        'fr': 'white-noise-and-lullabies-fr.html',
        'it': 'white-noise-and-lullabies-it.html',
        'pt': 'white-noise-and-lullabies-pt.html',
        'de': 'white-noise-and-lullabies-de.html'
    }
};

function getStaticPageKey(filename) {
    if (!filename) return null;
    for (const [key, langs] of Object.entries(staticPagesMap)) {
        if (Object.values(langs).includes(filename)) {
            return key;
        }
    }
    return null;
}

// Redirect logic for static/legal pages
function handleStaticPageRedirect(lang) {
    const currentPage = getCurrentPage();
    const pageKey = getStaticPageKey(currentPage);
    
    if (pageKey && staticPagesMap[pageKey][lang]) {
        const targetPage = staticPagesMap[pageKey][lang];
        if (targetPage !== currentPage) {
            window.location.href = targetPage;
            return true;
        }
    }
    return false;
}

document.addEventListener('DOMContentLoaded', () => {
    const currentPage = getCurrentPage();
    const pageKey = getStaticPageKey(currentPage);
    
    // If we are on a static page, the URL dictates the language
    let pageLang = null;
    if (pageKey) {
        for (const [l, file] of Object.entries(staticPagesMap[pageKey])) {
            if (file === currentPage || (currentPage === 'index.html' && l === 'es')) {
                pageLang = l;
                break;
            }
        }
    }

    let lang = localStorage.getItem('preferred-lang');
    
    if (pageLang) {
        // Trust the URL over localStorage for static pages
        lang = pageLang;
        localStorage.setItem('preferred-lang', lang);
    } else if (!lang) {
        // Fallback for dynamic pages if no localStorage
        const browserLang = (navigator.language || navigator.userLanguage).toLowerCase();
        if (browserLang.startsWith('en')) {
            lang = 'en';
        } else {
            lang = 'es';
        }
    }

    // 2. Translate index page dynamically
    if (!pageKey) {
        translatePage(lang);
    }

    // 3. Set up click listeners and active state for switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const btnLang = btn.getAttribute('data-lang');
        
        // Active class setting
        if (btnLang === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }

        btn.addEventListener('click', (e) => {
            const selectedLang = e.currentTarget.getAttribute('data-lang');
            if (selectedLang !== localStorage.getItem('preferred-lang')) {
                // If it's a static page, redirect instead of translating dynamically
                if (pageKey) {
                    localStorage.setItem('preferred-lang', selectedLang);
                    handleStaticPageRedirect(selectedLang);
                } else {
                    changeLanguage(selectedLang);
                }
            }
        });
    });
});

