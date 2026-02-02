document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const questionScreen = document.getElementById('question-screen');
    const successScreen = document.getElementById('success-screen');

    // Make the No button run away smoothly
    noBtn.addEventListener('mouseover', () => {
        // Calculate new position ensuring it stays within viewport
        const buttonWidth = noBtn.offsetWidth;
        const buttonHeight = noBtn.offsetHeight;

        // Random position but with padding from edges (50px)
        // Using window.innerWidth/Height ensures it can go anywhere on screen
        const maxX = window.innerWidth - buttonWidth - 50;
        const maxY = window.innerHeight - buttonHeight - 50;
        const minX = 50;
        const minY = 50;

        const x = Math.max(minX, Math.random() * maxX);
        const y = Math.max(minY, Math.random() * maxY);

        // Switch to fixed position if not already
        if (noBtn.style.position !== 'fixed') {
            // Get current position to prevent initial jump
            const rect = noBtn.getBoundingClientRect();
            noBtn.style.left = rect.left + 'px';
            noBtn.style.top = rect.top + 'px';
            noBtn.style.position = 'fixed';

            // Small delay to allow browser to register the switch to fixed, 
            // then apply the new position to trigger the transition
            requestAnimationFrame(() => {
                noBtn.style.left = `${x}px`;
                noBtn.style.top = `${y}px`;
            });
        } else {
            noBtn.style.left = `${x}px`;
            noBtn.style.top = `${y}px`;
        }
    });

    // Also move on click just in case
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Trigger the same mouseover logic
        const event = new Event('mouseover');
        noBtn.dispatchEvent(event);
    });

    // Handle Yes button click
    yesBtn.addEventListener('click', () => {
        questionScreen.classList.add('hidden');
        successScreen.classList.remove('hidden');
        createConfetti();
    });

    // Simple confetti effect
    function createConfetti() {
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.innerHTML = '❤️';
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -10 + 'px';
            confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
            confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            document.body.appendChild(confetti);
        }
    }

    // Background floating hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️'; // You can also use '💕' or other emojis
        heart.classList.add('bg-heart');

        // Randomize position and size
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px'; // Random size between 10px and 30px

        // Randomize animation duration
        const duration = Math.random() * 5 + 5; // Between 5 and 10 seconds
        heart.style.animationDuration = duration + 's';

        // Use a slightly different color for variety if desired (optional)
        // heart.style.color = Math.random() > 0.5 ? 'rgba(255, 105, 180, 0.6)' : 'rgba(255, 182, 193, 0.6)';

        document.body.appendChild(heart);

        // Remove after animation completes to avoid DOM buildup
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Create a new heart every 500ms
    setInterval(createHeart, 500);
});

// Add styles for confetti dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);
