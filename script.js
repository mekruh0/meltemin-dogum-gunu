document.addEventListener('DOMContentLoaded', () => {
    const backgroundMusic = document.getElementById('backgroundMusic');
    const startButton = document.getElementById('startButton');
    const envelopeContainer = document.getElementById('envelopeContainer');
    const unfoldButton = document.getElementById('unfoldButton');
    const finalGreetingElement = document.getElementById('finalGreeting');

    const steps = {
        step1: document.getElementById('step1'),
        step2: document.getElementById('step2'),
        step3: document.getElementById('step3'),
        step4: document.getElementById('step4'),
    };

    // --- BURALARI KENDİNE GÖRE DÜZENLE ---
    const recipientName = "Meltem"; // KIZIN ADINI BURAYA YAZ (Örn: Meltem)
    const fullMessage = "İyi ki doğdun, " + recipientName + "!"; 
    // ------------------------------------

    function transitionToStep(targetStepId) {
        const currentActive = document.querySelector('.step.active');
        if (currentActive) {
            currentActive.classList.remove('active');
        }
        steps[targetStepId].classList.add('active');
    }

    // Karşılama Ekranı ve Müzik Başlatma
    startButton.addEventListener('click', () => {
        transitionToStep('step2');
        backgroundMusic.play().catch(error => {
            console.log("Tarayıcı otomatik oynatmayı engelledi:", error);
        });
    });

    // Zarf Animasyonu
    envelopeContainer.addEventListener('click', () => {
        envelopeContainer.classList.add('open');
        envelopeContainer.querySelector('.click-instruction').style.opacity = '0'; 
        setTimeout(() => {
            transitionToStep('step3');
            setTimeout(() => {
                document.getElementById('letterContainer').classList.add('show');
            }, 100); 
        }, 700); 
    });

    // Mektubu Açma
    unfoldButton.addEventListener('click', () => {
        transitionToStep('step4');
        startCelebrationAnimations();
    });

    // Büyük Kutlama ve Animasyonlar
    function startCelebrationAnimations() {
        let i = 0;
        finalGreetingElement.textContent = ''; 
        finalGreetingElement.style.borderRight = '3px solid var(--accent-yellow)'; 
        
        const typingInterval = setInterval(() => {
            if (i < fullMessage.length) {
                finalGreetingElement.textContent += fullMessage.charAt(i);
                i++;
            } else {
                clearInterval(typingInterval);
                finalGreetingElement.classList.add('typed'); 
                
                // ANILAR BUTONUNUN USULCA BELİRMESİ
                setTimeout(() => {
                    const aniButonu = document.getElementById('ani-butonu');
                    if(aniButonu) {
                        aniButonu.style.display = 'block';
                        aniButonu.style.opacity = '0';
                        aniButonu.style.transition = 'opacity 1.5s ease-in-out';
                        setTimeout(() => aniButonu.style.opacity = '1', 10);
                    }
                }, 2000); 
            }
        }, 100); 

        // Efekt Tetikleyicileri
        createConfettiCannon(100, 0.5); 
        setTimeout(() => createConfettiCannon(80, 0.3), 500); 
        setTimeout(() => createConfettiCannon(60, 0.2), 1000); 
        createBalloons(15);
        createFireworks(5); 
    }

    // Konfeti Motoru
    function createConfettiCannon(count, delayMultiplier) {
        const confettiCannonContainer = document.querySelector('.confetti-cannon-container');
        const colors = ['var(--primary-red)', 'var(--accent-yellow)', 'var(--text-light)', '#00d8d6', '#8e44ad']; 

        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');

            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = `${Math.random() * 100}vw`; 
            confetti.style.top = `${Math.random() * 20 - 10}vh`; 

            const duration = Math.random() * 2 + 3; 
            const delay = Math.random() * delayMultiplier;
            confetti.style.animationDuration = `${duration}s`;
            confetti.style.animationDelay = `${delay}s`;
            
            const size = Math.random() * 8 + 4; 
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            if (Math.random() > 0.5) confetti.style.borderRadius = '50%'; 

            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confettiCannonContainer.appendChild(confetti);
            confetti.addEventListener('animationend', () => confetti.remove());
        }
    }

    // Balon Motoru
    function createBalloons(count) {
        const balloonsContainer = document.querySelector('.balloons-container');
        const colors = ['var(--primary-red)', 'var(--accent-yellow)', '#00d8d6', '#8e44ad', '#3498db'];

        for (let i = 0; i < count; i++) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon');

            balloon.style.left = `${Math.random() * 80 + 10}vw`; 
            balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            balloon.style.animationDuration = `${Math.random() * 6 + 10}s`; 
            balloon.style.animationDelay = `${Math.random() * 5}s`; 

            balloonsContainer.appendChild(balloon);
            balloon.addEventListener('animationend', () => balloon.remove());
        }
    }

    // Havai Fişek Motoru
    function createFireworks(count) {
        const fireworksContainer = document.querySelector('.fireworks-container');
        const colors = ['var(--primary-red)', 'var(--accent-yellow)', 'var(--text-light)', '#00d8d6'];

        for (let i = 0; i < count; i++) {
            const firework = document.createElement('div');
            firework.classList.add('firework');
            
            firework.style.left = `${Math.random() * 80 + 10}vw`;
            firework.style.bottom = `${Math.random() * 20}vh`; 
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            firework.style.boxShadow = `0 0 5px ${firework.style.backgroundColor}`; 
            
            const delay = Math.random() * 3; 
            firework.style.animationDelay = `${delay}s, ${delay + 3}s`; 
            
            fireworksContainer.appendChild(firework);
            firework.addEventListener('animationend', () => firework.remove());
        }
    }
});