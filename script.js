// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuBtn.textContent = navMenu.classList.contains('active') ? "✖" : "☰";
});

// Smooth nav close on click (mobile)
document.querySelectorAll('#nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuBtn.textContent = "☰";
    });
});

// Portfolio video modal
const portfolioItems = document.querySelectorAll('.portfolio-item');
const modal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const closeModal = document.getElementById('close-modal');

portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        const videoSrc = item.getAttribute('data-video');
        modalVideo.src = videoSrc;
        modal.style.display = 'flex';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    modalVideo.pause();
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        modalVideo.pause();
    }
});

// Floating particles in hero
const hero = document.querySelector('.hero');
for (let i = 0; i < 20; i++) {
    const particle = document.createElement('span');
    particle.classList.add('light-particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDuration = (5 + Math.random() * 10) + 's';
    hero.appendChild(particle);
}


function openLightbox(videoSrc) {
    const lightbox = document.getElementById('videoLightbox');
    const video = document.getElementById('lightboxVideo');
    video.src = videoSrc;
    lightbox.style.display = 'flex';
    video.play();
}

function closeLightbox() {
    const lightbox = document.getElementById('videoLightbox');
    const video = document.getElementById('lightboxVideo');
    lightbox.style.display = 'none';
    video.pause();
    video.currentTime = 0;
}
