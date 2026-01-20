document.addEventListener('DOMContentLoaded', function() {

    // Initialize Animate on Scroll (AOS)
    AOS.init({
        duration: 800,      // Animation duration
        easing: 'ease-in-out', // Animation easing
        once: true,         // Animate only once
        offset: 50,         // Trigger animations a little sooner
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});
