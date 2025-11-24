document.addEventListener("DOMContentLoaded", function () {
    /* Fixed Header on Scroll */
    const header = document.getElementById("header");
    const triggerHeight = 40;

    window.addEventListener("scroll", function () {
        if (window.scrollY > triggerHeight) {
            header.classList.add("fixed");
        } else {
            header.classList.remove("fixed");
        }
    });

    /* Gallery Section Functionalities */
    // Swiper Slider
    const gallerySwiper = new Swiper('.gallery-swiper', {
        loop: true,
        centeredSlides: true,
        slidesPerView: 3,
        spaceBetween: 20,
        autoplay: {
            delay: 4000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
        },
        pagination: {
            el: '.gallery-swiper .swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
                centeredSlides: false,
            },
            768: {
                slidesPerView: 2,
                centeredSlides: false,
            },
            1025: {
                slidesPerView: 3,
                centeredSlides: true,
            },
        },
    });

    // GLightbox
    const lightbox = GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        zoomable: true,
        autoplayVideos: false,
    });

    /* Packages Tab Switching */
    document.getElementById('standard-tab').addEventListener('click', function () {
        switchTab('standard');
    });

    document.getElementById('unlimited-tab').addEventListener('click', function () {
        switchTab('unlimited');
    });

    function switchTab(tabType) {
        // Toggle active class for tabs
        const standardTab = document.getElementById('standard-tab');
        const unlimitedTab = document.getElementById('unlimited-tab');

        if (tabType === 'standard') {
            standardTab.classList.add('active');
            unlimitedTab.classList.remove('active');
        } else {
            standardTab.classList.remove('active');
            unlimitedTab.classList.add('active');
        }

        // Toggle active class for package lists
        const standardPackages = document.querySelector('.standard-packages');
        const unlimitedPackages = document.querySelector('.unlimited-packages');

        if (tabType === 'standard') {
            standardPackages.classList.add('active');
            unlimitedPackages.classList.remove('active');
        } else {
            standardPackages.classList.remove('active');
            unlimitedPackages.classList.add('active');
        }
    }

    /* Success Stories Carousel */
    // Swiper Slider
    const successStoriesSwiper = new Swiper('.success-stories-swiper', {
        loop: false,
        slidesPerView: 3,
        spaceBetween: 20,
        centeredSlides: true,
        allowTouchMove: false,
        speed: 0,
        freeMode: true,
        freeModeMomentum: false,
        pagination: false,
        navigation: false,
        breakpoints: {
            0: {
                slidesPerView: 1,
                centeredSlides: false,
            },
            768: {
                slidesPerView: 2,
                centeredSlides: false,
            },
            1025: {
                slidesPerView: 3,
                centeredSlides: true,
            },
        },
    });

    // Manual smooth carousel scroll
    let isHovered = false;
    let speed = 1; // pixels per frame, adjustable for faster/slower scroll
    let lastTranslate = successStoriesSwiper.getTranslate();

    function animate() {
        if (!isHovered) {
            const wrapper = successStoriesSwiper.wrapperEl;
            const translate = successStoriesSwiper.getTranslate() - speed;
            const wrapperWidth = wrapper.scrollWidth / 2;

            // reset after first half (the original slides)
            if (Math.abs(translate) >= wrapperWidth) {
                successStoriesSwiper.setTranslate(0);
                lastTranslate = 0;
            } else {
                successStoriesSwiper.setTranslate(translate);
                lastTranslate = translate;
            }
        }
        requestAnimationFrame(animate);
    }

    // Start animation
    requestAnimationFrame(animate);

    // Pause/resume on hover
    const swiperEl = document.querySelector('.success-stories-swiper');
    // Pause/resume logic with exact position freeze
    swiperEl.addEventListener('mouseenter', () => {
        isHovered = true;
        lastTranslate = successStoriesSwiper.getTranslate();
    });

    swiperEl.addEventListener('mouseleave', () => {
        successStoriesSwiper.setTranslate(lastTranslate);
        isHovered = false;
    });

    successStoriesSwiper.on('resize', () => {
        lastTranslate = successStoriesSwiper.getTranslate();
    });

    /* FAQ Items Toggle */
    const faqItems = document.querySelectorAll('.faq-item');

    // Automatically open the first FAQ item
    if (faqItems.length > 0) {
        faqItems[0].classList.add('faq-item-active');
        const firstDesc = faqItems[0].querySelector('.faq-desc');
        firstDesc.style.maxHeight = firstDesc.scrollHeight + 'px';
        firstDesc.style.opacity = '1';
    }

    // Add click listeners to toggle items
    faqItems.forEach(item => {
        const title = item.querySelector('.faq-title');
        const desc = item.querySelector('.faq-desc');

        title.addEventListener('click', () => {
            const isActive = item.classList.contains('faq-item-active');

            if (isActive) {
                // Collapse
                desc.style.maxHeight = desc.scrollHeight + 'px'; // set current height first
                requestAnimationFrame(() => {
                    desc.style.maxHeight = '0';
                    desc.style.opacity = '0';
                });
                item.classList.remove('faq-item-active');
            } else {
                // Expand
                item.classList.add('faq-item-active');
                desc.style.maxHeight = desc.scrollHeight + 'px';
                desc.style.opacity = '1';
            }
        });

        // Reset height when transition ends (for clean re-opening)
        desc.addEventListener('transitionend', () => {
            if (!item.classList.contains('faq-item-active')) {
                desc.style.maxHeight = '0';
            } else {
                desc.style.maxHeight = 'none';
            }
        });
    });

    /* Animate elements when they appear in view, not supported out-of-the-box from Animate.csss */
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const animation = el.dataset.animate || 'animate__fadeIn';
                el.classList.add('animate__animated', animation);
                el.style.opacity = 1;
                el.style.visibility = 'visible';
                // Don't reanimate after the first scroll
                observer.unobserve(el);
            }
        });
    }, {
        threshold: 0.6
    });

    animatedElements.forEach(el => observer.observe(el));
});