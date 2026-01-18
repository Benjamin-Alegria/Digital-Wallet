// Variables del formulario
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const loginMessage = document.getElementById('loginMessage');

// Datos de Validacion para demostración del Proyecto
const demoCredentials = {
    email: 'demo@wallet.com',
    password: 'password123'
};

// Funcion para mostrar y ocultar la contraseña
togglePasswordBtn.addEventListener('click', function() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    togglePasswordBtn.textContent = type === 'password' ? '❌' : '👁️';
});

// Funcion para validar si la informacion entregada es un correo electrónico
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Limpiar mensajes de error
emailInput.addEventListener('focus', function() {
    emailError.textContent = '';
});

passwordInput.addEventListener('focus', function() {
    passwordError.textContent = '';
});

// Manejo del formulario
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Limpiar mensajes previos
    emailError.textContent = '';
    passwordError.textContent = '';
    loginMessage.textContent = '';
    loginMessage.className = '';

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let isValid = true;

    // Validaciones
    if (!email) {
        emailError.textContent = 'El correo electrónico es requerido';
        isValid = false;
    } else if (!validateEmail(email)) {
        emailError.textContent = 'Por favor ingresa un correo válido';
        isValid = false;
    }

    if (!password) {
        passwordError.textContent = 'La contraseña es requerida';
        isValid = false;
    } else if (password.length < 6) {
        passwordError.textContent = 'La contraseña debe tener al menos 6 caracteres';
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Simulación de login
    const loginBtn = loginForm.querySelector('.btn-login');
    loginBtn.disabled = true;
    loginBtn.textContent = 'Iniciando sesión...';

    setTimeout(() => {
        // Verificar si se ingresaron las credenciales de demostración
        if (email === demoCredentials.email && password === demoCredentials.password) {
            // Login exitoso
            loginMessage.textContent = '✓ ¡Bienvenido! Redirigiendo...';
            loginMessage.className = 'success';
            
            // Guardar en sessionStorage la sesión actual
            sessionStorage.setItem('walletUser', email);
            
            // Guardar en localStorage si está marcado "Recuérdame"
            const rememberCheckbox = document.getElementById('remember');
            if (rememberCheckbox.checked) {
                localStorage.setItem('walletUser', email);
            }

            // Redirigir al menú
            setTimeout(() => {
                window.location.href = 'Page/menu.html';
            }, 1500);
        } else {
            // Login fallido
            loginMessage.textContent = '✗ Correo o contraseña incorrectos';
            loginMessage.className = 'error';
            loginBtn.disabled = false;
            loginBtn.textContent = 'Iniciar Sesión';
            passwordInput.value = '';
        }
    }, 1500);
});

// Cargar email guardado con la funcion recuerdame si es que existe
window.addEventListener('load', function() {
    const savedEmail = localStorage.getItem('walletUser');
    if (savedEmail) {
        emailInput.value = savedEmail;
        document.getElementById('remember').checked = true;
    }
});

// Validación en tiempo real si es que los datos del correo y contraseña son correctos y validos
emailInput.addEventListener('blur', function() {
    if (this.value && !validateEmail(this.value)) {
        emailError.textContent = 'Correo inválido';
    }
});

passwordInput.addEventListener('input', function() {
    if (this.value && this.value.length < 6) {
        passwordError.textContent = 'Mínimo 6 caracteres';
    } else {
        passwordError.textContent = '';
    }
});
