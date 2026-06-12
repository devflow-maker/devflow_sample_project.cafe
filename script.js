
// Responsive Mobile Navigation Menu Toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close menu panel when clicking a link on mobile viewports
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks) navLinks.classList.remove('active');
    });
});

// Dynamic Menu Categories Grid Filter System
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const selectedFilter = button.getAttribute('data-filter');

        menuItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (selectedFilter === 'all' || itemCategory === selectedFilter) {
                item.style.style.setProperty('display', 'flex', 'important');
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Target WhatsApp and Email links specifically via their class names
const sampleAlertAction = function (event) {
    event.preventDefault();
    alert("⚠️ Demo Website Notice\nThis is only a sample website created for demonstration purposes. If you'd like a professional  website with features such as online appointment booking, profiles, and a modern responsive design, feel free to contact us at +91 7983934266.");
};

const whatsappBtn = document.querySelector('.btn-whatsapp');
const emailBtn = document.querySelector('.btn-email');

if (whatsappBtn) whatsappBtn.addEventListener('click', sampleAlertAction);
if (emailBtn) emailBtn.addEventListener('click', sampleAlertAction);
