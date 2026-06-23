document.addEventListener('DOMContentLoaded', () => {
    
    // 1. DYNAMIC SYSTEM CONTEXT TYPING EFFECT
    const phrases = [
        "Prompt Engineer Intern.", 
        "AI Product Builder.", 
        "LLM Pipeline Orchestrator.", 
        "Data Scientist."
    ];
    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;
    
    const typingElement = document.getElementById('typing-text');

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, characterIndex - 1);
            characterIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, characterIndex + 1);
            characterIndex++;
        }

        // Mechanical typing physics emulation
        let speed = isDeleting ? 30 : 65;

        if (!isDeleting && characterIndex === currentPhrase.length) {
            speed = 2500; // Pause cleanly on completed word
            isDeleting = true;
        } else if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400; // Delay before initiating next line generation
        }

        setTimeout(typeEffect, speed);
    }

    if (typingElement) typeEffect();

    // 2. TACTILE OVERRIDE FOR INTERNAL NAVIGATION ROUTING
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});