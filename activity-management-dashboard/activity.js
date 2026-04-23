document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const activityId = params.get('id') || "1";
    const data = activitiesData.joined[activityId];

    if (data) {
        const titleEl = document.getElementById('app-title');
        if (titleEl) titleEl.innerText = data.title;
        
        const box = document.querySelector('.announcement-box');
        if (box) {
            box.innerHTML = '';
            data.announcement.forEach(msg => {
                const p = document.createElement('p');
                p.innerText = msg;
                box.appendChild(p);
            });
        }

        const itemCount = document.querySelector('.item-count');
        if (itemCount) itemCount.innerText = `ของที่สั่ง ได้แล้ว ${data.progressItems}/${data.totalItems} ชิ้น`;

        const progressMini = document.querySelector('.progress-mini');
        if (progressMini) {
            const budgetPercent = (data.budgetProgress / data.budgetTotal) * 100;
            progressMini.style.width = `${budgetPercent}%`;
        }
        
        const progressText = document.querySelector('.progress-text');
        if (progressText) progressText.innerText = `${data.budgetProgress} / ${data.budgetTotal}`;
    }
    
    // Helper to add click listener by ID
    const bindClick = (id, callback) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', callback);
    };

    // Navigation and Actions
    bindClick('btn-tasks', () => navigateTo('tasks.html'));
    
    bindClick('btn-orders', () => navigateTo('form.html?type=order'));
    bindClick('btn-withdraw', () => navigateTo('form.html?type=withdraw'));
    bindClick('btn-docs', () => {
        if (data && data.driveLink) {
            window.open(data.driveLink, '_blank');
        } else {
            alert('No documents folder linked for this activity.');
        }
    });
    
    bindClick('fab-add', () => {
        alert('Add new activity clicked');
    });

    // Handle Nav Items if they need specific behavior
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Smoothly handle navigation if needed, or just let default <a> behavior work
            const href = item.getAttribute('href');
            if (href === '#' || !href) {
                e.preventDefault();
                alert('Feature coming soon!');
            }
        });
    });
});
