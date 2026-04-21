document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    
    if (cursorDot && cursorRing) {
        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;
        
        const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0);

        if (!isTouchDevice) {
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
            });
            
            const render = () => {
                ringX += (mouseX - ringX) * 0.15;
                ringY += (mouseY - ringY) * 0.15;
                cursorRing.style.left = `${ringX}px`;
                cursorRing.style.top = `${ringY}px`;
                requestAnimationFrame(render);
            };
            render();

            // Add hover states to interactable elements
            const interactables = document.querySelectorAll('button, a, input, select, textarea, .brutal-card');
            interactables.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    document.body.classList.add('cursor-hovered');
                });
                el.addEventListener('mouseleave', () => {
                    document.body.classList.remove('cursor-hovered');
                });
            });
        } else {
            cursorDot.style.display = 'none';
            cursorRing.style.display = 'none';
            document.body.style.cursor = 'auto';
        }
    }

    // Scramble text effect
    const scrambleElements = document.querySelectorAll('.mono-data, .scramble');
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    
    scrambleElements.forEach(el => {
        const originalText = el.innerHTML;
        const strippedText = el.innerText;
        let iteration = 0;
        
        setTimeout(() => {
            const interval = setInterval(() => {
                el.innerText = strippedText.split('')
                    .map((letter, index) => {
                        if(index < iteration) {
                            return strippedText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');
                
                if (iteration >= strippedText.length) {
                    clearInterval(interval);
                    el.innerHTML = originalText;
                }
                
                iteration += 1 / 3;
            }, 30);
        }, 600); 
    });
});
