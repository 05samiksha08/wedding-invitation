// script.js
const openBtn = document.getElementById('open-invitation');
const landing = document.getElementById('landing');
const invitation = document.getElementById('invitation');
const heartsContainer = document.querySelector('.hearts-container');

// Open Invitation
openBtn.addEventListener('click', () => {
    landing.classList.add('hidden');
    invitation.classList.remove('hidden');
    createHearts(20); // 20 floating hearts
});

// Function to create multiple hearts
function createHearts(count) {
    for(let i=0; i<count; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (10 + Math.random() * 20) + 'px';
        heart.style.animationDuration = (4 + Math.random() * 4) + 's';
        heartsContainer.appendChild(heart);
        heart.textContent = '❤️';
    }
}
