const starsContainer = document.querySelector('.stars');

for (let i = 0; i < 180; i++) {
    const star = document.createElement('div');
    star.style.position = 'absolute';
    star.style.width = Math.random() * 3 + 'px';
    star.style.height = star.style.width;
    star.style.background = 'white';
    star.style.borderRadius = '50%';
    star.style.top = Math.random() * 100 + '%';
    star.style.left = Math.random() * 100 + '%';
    star.style.opacity = Math.random();
    star.style.animation = `berkedip ${Math.random() * 3 + 1}s infinite`;
    starsContainer.appendChild(star);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes berkedip {
        0%, 100% { opacity: 0.2; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);
