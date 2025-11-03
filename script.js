// --- Scroll Animation (ใช้ตัวเดิมได้เลย) ---
const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');

const observerOptions = {
    root: null, 
    rootMargin: '0px',
    threshold: 0.1 
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

elementsToAnimate.forEach(element => {
    observer.observe(element);
});

// --- Smooth Scrolling (ใช้ตัวเดิมได้เลย) ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});