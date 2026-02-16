document.addEventListener('DOMContentLoaded', () => {
    // 1. Runaway Button
    const runawayBtn = document.getElementById('runaway-btn');
    const runawayCard = runawayBtn.parentElement;

    runawayBtn.addEventListener('mouseover', () => {
        const maxX = runawayCard.offsetWidth - runawayBtn.offsetWidth;
        const maxY = runawayCard.offsetHeight - runawayBtn.offsetHeight;
        
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        runawayBtn.style.position = 'absolute';
        runawayBtn.style.left = randomX + 'px';
        runawayBtn.style.top = randomY + 'px';
    });

    // 2. Random Compliment
    const compliments = [
        "You look fantastic!",
        "Your code compiles on the first try.",
        "You smell like victory.",
        "You're a genius, honestly.",
        "Even your bugs are features.",
        "Your vibe is immaculate.",
        "You deserve a snack.",
        "Nice shoes!"
    ];

    const complimentBtn = document.getElementById('compliment-btn');
    const complimentText = document.getElementById('compliment-text');

    complimentBtn.addEventListener('click', () => {
        const random = compliments[Math.floor(Math.random() * compliments.length)];
        complimentText.innerText = random;
        complimentText.style.animation = 'glow 0.5s ease-in-out';
        setTimeout(() => complimentText.style.animation = '', 500);
    });

    // 3. Vibe Check
    const vibeBtn = document.getElementById('vibe-btn');
    const vibeFill = document.getElementById('vibe-fill');
    const vibeResult = document.getElementById('vibe-result');

    vibeBtn.addEventListener('click', () => {
        vibeBtn.disabled = true;
        vibeResult.innerText = "Scanning...";
        vibeFill.style.width = '0%';
        
        // Simulate scan
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress > 100) progress = 100;
            vibeFill.style.width = progress + '%';

            if (progress === 100) {
                clearInterval(interval);
                const score = Math.floor(Math.random() * 100);
                vibeResult.innerText = `Vibe Score: ${score}/100`;
                vibeBtn.disabled = false;
                
                if (score > 80) vibeResult.style.color = '#00ff00';
                else if (score < 40) vibeResult.style.color = '#ff0000';
                else vibeResult.style.color = '#ffff00';
            }
        }, 100);
    });
});
