document.addEventListener('DOMContentLoaded', () => {

    // 1. Intro Screen & Audio
    const beginBtn = document.getElementById('begin-btn');
    const introScreen = document.getElementById('intro-screen');
    const storyContainer = document.getElementById('story-container');
    const audio = document.getElementById('bg-audio');

    beginBtn.addEventListener('click', () => {
        if (audio) {
            audio.play().catch(e => console.log("Audio play failed:", e));
        }

        introScreen.style.opacity = '0';
        setTimeout(() => {
            introScreen.style.display = 'none';
            storyContainer.classList.remove('hidden');
            initSlideshow();
        }, 1500);
    });

    // 2. Bento Shuffle Logic
    function initSlideshow() {
        const shuffleBoxes = document.querySelectorAll('.shuffle-box');

        shuffleBoxes.forEach(box => {
            const images = box.querySelectorAll('.bento-img');
            if (images.length <= 1) return;

            let currentIdx = 0;
            // Randomize interval to make shuffle look organic
            const intervalTime = Math.random() * 2000 + 3000;

            setInterval(() => {
                images[currentIdx].classList.remove('active');
                currentIdx = (currentIdx + 1) % images.length;
                images[currentIdx].classList.add('active');
            }, intervalTime);
        });
    }

    // 3. Scroll Intersection Observer for Animations
    const animElements = document.querySelectorAll('.scroll-anim');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    animElements.forEach(el => {
        observer.observe(el);
    });

    // 4. Floating Hearts Logic
    const heartsContainer = document.getElementById('hearts-container');
    const createHeart = () => {
        const heart = document.createElement('div');
        heart.classList.add('heart');

        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        const scale = Math.random() * 0.5 + 0.5;
        heart.style.transform = `rotate(-45deg) scale(${scale})`;

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    };

    // Generate hearts
    setInterval(createHeart, 500);

    // 5. Love Calculator Logic
    const calcBtn = document.getElementById('love-calc-btn');
    const modal = document.getElementById('love-calc-modal');
    const closeBtn = document.getElementById('close-modal-btn');
    const calculateBtn = document.getElementById('calculate-btn');

    const step1 = document.getElementById('calc-step-1');
    const step2 = document.getElementById('calc-step-2');
    const step3 = document.getElementById('calc-step-3');

    // Show button when scrolled to bottom
    window.addEventListener('scroll', () => {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
            calcBtn.classList.add('visible');
        } else {
            calcBtn.classList.remove('visible');
        }
    });

    // Open Modal
    calcBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        step1.classList.remove('hidden');
        step2.classList.add('hidden');
        step3.classList.add('hidden');
        document.getElementById('name1').value = '';
        document.getElementById('name2').value = '';
    });

    // Close Modal
    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // Execute Calculation
    calculateBtn.addEventListener('click', () => {
        const name1 = document.getElementById('name1').value;
        const name2 = document.getElementById('name2').value;

        if (!name1 || !name2) {
            alert("Please enter both names!");
            return;
        }

        // Check if names contain Pallavi and Ujjawal
        const n1 = name1.toLowerCase().trim();
        const n2 = name2.toLowerCase().trim();
        const isPallavi = (n1.includes('pallavi') || n2.includes('pallavi'));
        const isUjjawal = (n1.includes('ujjawal') || n2.includes('ujjawal'));

        let matchPercentage = 0;
        let matchText = "";

        if (isPallavi && isUjjawal) {
            matchPercentage = 100;
            matchText = "You two are meant to be together forever! ❤️";
        } else {
            // Random match between 10% and 99% for everyone else
            matchPercentage = Math.floor(Math.random() * 90) + 10;
            matchText = "Hmm, there's a spark! Keep trying! ✨";
        }

        step3.innerHTML = `
            <h2 class="romantic-title pulse-text">${matchPercentage}% Match!</h2>
            <p>${matchText}</p>
        `;

        // Show loading step
        step1.classList.add('hidden');
        step2.classList.remove('hidden');

        // Secretly send data
        // Secretly send data
        // TODO: Replace this URL with your Google Apps Script Web App URL!
        const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxPA4eV-v8Nkrepgx0oxTQ6Ki-IoO6hs8aKV1Cfl4MqR-_Df-_PcjDwheSjvlWnmBQUIw/exec"; 
        
        if (SCRIPT_URL && !SCRIPT_URL.includes("spreadsheets/d")) {
            const urlWithParams = `${SCRIPT_URL}?name1=${encodeURIComponent(name1)}&name2=${encodeURIComponent(name2)}`;
            fetch(urlWithParams, { mode: 'no-cors' }).catch(e => console.log("Secret request sent"));
        }

        // Fake processing time, then show result
        setTimeout(() => {
            step2.classList.add('hidden');
            step3.classList.remove('hidden');

            // Fire some confetti hearts
            for (let i = 0; i < 15; i++) {
                setTimeout(createHeart, i * 200);
            }
        }, 3000);
    });
});
