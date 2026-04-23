// Protection script to ensure user is logged in
document.addEventListener('DOMContentLoaded', async () => {
    // Wait for supabaseClient to be available
    const checkSession = async () => {
        if (!window.supabaseClient) {
            console.warn('Supabase client not initialized yet');
            return;
        }

        const { data: { session } } = await window.supabaseClient.auth.getSession();
        
        if (!session) {
            console.log('No session found, redirecting to login...');
            window.location.href = 'login.html';
        }
    };

    // Small delay to ensure scripts are loaded
    setTimeout(checkSession, 100);

    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const { error } = await window.supabaseClient.auth.signOut();
            if (error) {
                alert('การออกจากระบบล้มเหลว: ' + error.message);
            } else {
                window.location.href = 'login.html';
            }
        });
    }
});
