/* =========================================================
   🎯 CUTE USER MENU (Dropdown Logic)
   ========================================================= */

export function initUserMenu() {
    const userDropdown = document.querySelector('.user-dropdown');
    const userButton = userDropdown?.querySelector('.icon-btn');
    const userPanel = userDropdown?.querySelector('.user-dropdown__panel');

    if (!userDropdown || !userButton || !userPanel) return;

    // 🎯 1. Add a cute "Boop" (scale) effect to the icon on hover
    userButton.addEventListener('mouseenter', () => {
        userButton.style.transform = 'scale(1.1) translateY(-2px)';
        userButton.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    
    userButton.addEventListener('mouseleave', () => {
        userButton.style.transform = 'scale(1) translateY(0)';
    });

    // 🎯 2. Toggle menu on click (for mobile/touch devices)
    userButton.addEventListener('click', (e) => {
        e.preventDefault();
        userDropdown.classList.toggle('is-active');
    });

    // 🎯 3. Close the menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (!userDropdown.contains(e.target)) {
            userDropdown.classList.remove('is-active');
        }
    });

    // 🎯 4. Close the menu when pressing the Escape key (Accessibility)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            userDropdown.classList.remove('is-active');
        }
    });

    // 🎯 5. Cute stagger animation for the buttons inside the menu
    const menuButtons = userPanel.querySelectorAll('.btn');
    userPanel.addEventListener('mouseenter', () => {
        menuButtons.forEach((btn, index) => {
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(10px)';
            btn.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            
            setTimeout(() => {
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            }, index * 100); // 100ms delay between each button
        });
    });
}