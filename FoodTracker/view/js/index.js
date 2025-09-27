document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

   
        if (username === '') {
            alert('Por favor, ingresa tu nombre de usuario.');
            return; 
        }

  

        if (password.length < 8) {
            alert('La contraseña debe tener al menos 8 caracteres.');
            return;
        }

        
        if (!/[A-Z]/.test(password)) {
            alert('La contraseña debe contener al menos una letra mayúscula.');
            return;
        }

        
        if (/(.)\1{2,}/.test(password)) {
            alert('La contraseña no debe tener más de dos caracteres consecutivos iguales .');
            return;
        }

        
        if (!/[^a-zA-Z0-9]/.test(password)) {
            alert('La contraseña debe contener al menos un carácter especial .');
            return;
        }

        let hasConsecutiveNumbers = false;
        for (let i = 0; i <= 9; i++) {
            const numStr = i.toString();
           
            if (password.includes(numStr + (i + 1).toString())) {
                hasConsecutiveNumbers = true;
                break;
            }
          
            if (password.includes(numStr + (i - 1).toString())) {
                hasConsecutiveNumbers = true;
                break;
            }
        }
        
        if (password.includes('90')) {
             hasConsecutiveNumbers = true;
        }


        if (hasConsecutiveNumbers) {
            alert('La contraseña no debe contener números consecutivos .');
            return;
        }

        
        window.location.href = 'ingreso.html';
    });
});