document.addEventListener('DOMContentLoaded', () => {
    const pullHandle = document.getElementById('pullHandle');
    const body = document.body;
    const root = document.documentElement;
    const cord = document.querySelector('.cord');

    let isDragging = false;
    let startY = 0;
    const dragThreshold = 40; // Shorter distance for shorter cord
    let isOn = false;
    let rAFId = null;

    // --- State Update Function ---
    const updateState = (lightOn) => {
        isOn = lightOn;
        if (isOn) {
            body.classList.add('light-on');
        } else {
            body.classList.remove('light-on');
        }
    };

    // --- Drag Logic ---
    const onStart = (e) => {
        isDragging = true;
        startY = e.clientY || (e.touches ? e.touches[0].clientY : 0);
        
        // Disable transitions IMMEDIATELY for 1:1 sync
        cord.style.transition = 'none';
        pullHandle.style.transition = 'none';
        pullHandle.style.cursor = 'grabbing';
        
        // Prevent default touch behavior
        if (e.type === 'touchstart') {
            e.preventDefault();
        }
    };

    const onMove = (e) => {
        if (!isDragging) return;

        const currentY = e.clientY || (e.touches ? e.touches[0].clientY : 0);
        const deltaY = currentY - startY;
        
        // Use requestAnimationFrame for butter-smooth visual updates
        if (rAFId) cancelAnimationFrame(rAFId);
        
        rAFId = requestAnimationFrame(() => {
            if (deltaY > 0) {
                // 1:1 following with a tighter limit for the short cord
                const pullValue = Math.min(deltaY, 80); 
                root.style.setProperty('--pull-amount', `${pullValue}px`);
                
                // Feedback scale
                if (deltaY > dragThreshold) {
                    pullHandle.style.transform = 'scale(1.15)';
                } else {
                    pullHandle.style.transform = 'scale(1)';
                }
            }
        });
    };

    const onEnd = (e) => {
        if (!isDragging) return;
        isDragging = false;
        
        if (rAFId) cancelAnimationFrame(rAFId);
        
        pullHandle.style.cursor = 'grab';
        
        // Check for toggle
        const finalY = e.clientY || (e.changedTouches ? e.changedTouches[0].clientY : startY);
        const finalDelta = finalY - startY;

        if (finalDelta > dragThreshold) {
            updateState(!isOn);
        }

        // Re-enable smooth transition for the snap-back
        cord.style.transition = 'height 0.4s cubic-bezier(0.18, 0.89, 0.32, 1.28)';
        pullHandle.style.transition = 'transform 0.3s ease';
        root.style.setProperty('--pull-amount', '0px');
        pullHandle.style.transform = 'scale(1)';
    };

    // Mouse Events
    pullHandle.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    // Touch Events
    pullHandle.addEventListener('touchstart', onStart, { passive: false });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);

    // Form logic
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.querySelector('.login-btn');
            btn.innerText = "Connecting...";
            btn.style.opacity = "0.7";
            setTimeout(() => {
                alert("Login successful! Welcome back.");
                btn.innerText = "Login";
                btn.style.opacity = "1";
            }, 1200);
        });
    }
});
