document.addEventListener('DOMContentLoaded', () => {
    const hamburgerButton = document.getElementById('hamburger-button');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (hamburgerButton && mobileMenu) {
        hamburgerButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
    }

    const logoLink = document.getElementById('logo-link');
    const audio = document.getElementById('ribit');

    if (logoLink && audio) {
        logoLink.addEventListener('click', (e) => {
            e.preventDefault();
            audio.currentTime = 0; 
            audio.play().then(() => {
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 500);
            }).catch(error => {
                console.log("No se pudo reproducir el audio:", error);
                window.location.href = 'index.html';
            });
        });
    }
});
