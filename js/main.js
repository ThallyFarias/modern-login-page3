document.addEventListener('DOMContentLoaded', () => {
    // Handle Login Form
    const loginForm = document.querySelector('form[action="#"]'); // Generic selector, or better to use IDs if available
    // Better strategy: Select by button or unique structure, or add IDs to forms in HTML.
    // Let's assume the previous code selected the first form. Use explicit IDs for robustness.
    
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const passwordInput = form.querySelector('input[type="password"]');
            const nameInput = form.querySelector('input[type="text"]'); // For signup
            const submitBtn = form.querySelector('.btn-primary');
            
            let isValid = true;
            
            // Validate Name (if present)
            if (nameInput) {
                if (!nameInput.value || nameInput.value.length < 2) {
                    isValid = false;
                    nameInput.style.borderColor = 'var(--color-error)';
                } else {
                    nameInput.style.borderColor = 'var(--color-border)';
                }
            }

            // Validate Email
            if (emailInput) {
                if (!emailInput.value || !emailInput.value.includes('@')) {
                    isValid = false;
                    emailInput.style.borderColor = 'var(--color-error)';
                } else {
                    emailInput.style.borderColor = 'var(--color-border)';
                }
            }

            // Validate Password
            if (passwordInput) {
                if (!passwordInput.value || passwordInput.value.length < 6) {
                    isValid = false;
                    passwordInput.style.borderColor = 'var(--color-error)';
                } else {
                    passwordInput.style.borderColor = 'var(--color-border)';
                }
            }

            if (isValid) {
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Processing...';
                submitBtn.style.opacity = '0.8';
                
                // Simulate API call
                setTimeout(() => {
                    alert('Success! (Simulated)');
                    submitBtn.textContent = originalText;
                    submitBtn.style.opacity = '1';
                    if (nameInput) {
                         // Redirect to login after cleanup if it was signup
                         window.location.href = 'index.html';
                    }
                }, 1500);
            }
        });

        // Clear error on input
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.style.borderColor = 'var(--color-border)';
            });
        });
    });
});
