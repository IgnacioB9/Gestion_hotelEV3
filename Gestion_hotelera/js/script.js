document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const currentPage = window.location.pathname.split('/').pop();

    // LOGIN
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const usuario = document.getElementById('usuario').value.trim();
            const password = document.getElementById('password').value.trim();

            if (usuario === 'admin' && password === 'admin123') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('rol', 'admin');
                window.location.href = 'administrador/gestionUsuario.html';
            } else if (usuario === 'encargado' && password === 'hotel123') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('rol', 'encargado');
                window.location.href = 'encargado/gestionHabitacion.html';
            } else {
                alert('❌ Usuario o contraseña incorrectos');
            }
        });
    }

    // CONTROL DE ACCESO POR PÁGINA
    const paginasEncargado = [
        'gestionHabitacion.html',
        'pasajerosyAsignacion.html',
        'reportes.html'
    ];

    const paginasAdmin = [
        'gestionUsuario.html'
    ];

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const rol = localStorage.getItem('rol');

    if ([...paginasEncargado, ...paginasAdmin].includes(currentPage)) {
        if (isLoggedIn !== 'true') {
            // No hay sesión -> volver al login
            const rutaLogin = currentPage === 'gestionUsuario.html' ? 'index.html' : '../index.html';
            window.location.href = rutaLogin;
            return;
        }

        // Validar accesos según rol
        if (rol === 'encargado' && paginasAdmin.includes(currentPage)) {
            alert('🚫 No tienes permiso para acceder a esta página.');
            window.location.href = '../encargado/gestionHabitacion.html';
        }

        if (rol === 'admin' && paginasEncargado.includes(currentPage)) {
            alert('🚫 Solo el encargado puede acceder a esta sección.');
            window.location.href = '../administrador/gestionUsuario.html';
        }
    }

    // LOGOUT
    const logoutButton = document.querySelector('.btn-logout');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('rol');

            // Detectar ruta actual y construir la ruta al login correctamente
            let rutaLogin = 'index.html';
            if (window.location.pathname.includes('/administrador/') || window.location.pathname.includes('/encargado/')) {
                rutaLogin = '../index.html';
            }

            window.location.href = rutaLogin;
        });
    }
});

// FUNCIÓN PARA MOSTRAR SECCIONES
function showSection(section) {
    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(el => {
        el.classList.remove('active');
    });
    
    // Remover clase active de todos los botones
    document.querySelectorAll('.sub-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Mostrar la sección seleccionada
    if (section === 'habitaciones') {
        document.getElementById('habitaciones-section').classList.add('active');
        document.querySelectorAll('.sub-nav-btn')[0].classList.add('active');
    } else if (section === 'pasajeros') {
        document.getElementById('pasajeros-section').classList.add('active');
        document.querySelectorAll('.sub-nav-btn')[1].classList.add('active');
    }else if(section === 'registro') {
        document.getElementById('registro-section').classList.add('active');
        document.querySelectorAll('.sub-nav-btn')[0].classList.add('active');
    } else if (section === 'asignacion') {
        document.getElementById('asignacion-section').classList.add('active');
        document.querySelectorAll('.sub-nav-btn')[1].classList.add('active');
    }
}

