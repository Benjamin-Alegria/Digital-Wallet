// Verificar si el usuario está autenticado
function checkAuthentication() {
    const user = sessionStorage.getItem('walletUser');
    if (!user) {
        window.location.href = '../index.html';
        return;
    }
    // Mostrar nombre del usuario
    const userName = document.getElementById('userName');
    const userEmail = sessionStorage.getItem('walletUser');
    userName.textContent = userEmail.split('@')[0];
}

// Llamar verificación al cargar
checkAuthentication();

// Cerrar sesión
const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', function() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        sessionStorage.removeItem('walletUser');
        window.location.href = '../index.html';
    }
});

// Navegación del menú
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.content-section');

navItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();

        navItems.forEach(i => i.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));
        
        this.classList.add('active');
        const sectionId = this.getAttribute('data-section');
        document.getElementById(sectionId).classList.add('active');
    });
});

// Búsqueda de transacciones según filtro de enviado y recibido, además de nombre o detalle de la transacción
const searchInput = document.getElementById('searchTransactions');
const filterSelect = document.getElementById('filterType');

if (searchInput && filterSelect) {
    function filterTransactions() {
        const searchTerm = searchInput.value.toLowerCase();
        const filterType = filterSelect.value;
        const rows = document.querySelectorAll('#transactionsTable tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const type = row.querySelector('.badge').classList.contains('sent') ? 'sent' : 'received';
            
            let show = text.includes(searchTerm);
            if (filterType) {
                show = show && type === filterType;
            }
            
            row.style.display = show ? '' : 'none';
        });
    }
    
    searchInput.addEventListener('input', filterTransactions);
    filterSelect.addEventListener('change', filterTransactions);
}

// Animación al cargar
window.addEventListener('load', function() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});
