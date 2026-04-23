document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('btn-login-submit');
    const supabase = window.supabaseClient;

    if (!supabase) {
        console.error('Supabase client not found on window object!');
        alert('ระบบผิดพลาด: ไม่สามารถเชื่อมต่อกับฐานข้อมูลได้ (Supabase not initialized)');
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', async () => {
            const email = document.getElementById('uid').value;
            const password = document.getElementById('pwd').value;

            if (!email || !password) {
                alert('โปรดระบุอีเมลและรหัสผ่าน');
                return;
            }

            loginBtn.disabled = true;
            loginBtn.textContent = 'กำลังเข้าสู่ระบบ...';

            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });

            console.log('Login attempt result:', { data, error });

            if (error) {
                console.error('Login error:', error);
                alert('การเข้าสู่ระบบล้มเหลว: ' + error.message);
                loginBtn.disabled = false;
                loginBtn.textContent = 'เข้าสู่ระบบ';
            } else {
                console.log('Login successful:', data);
                window.location.href = 'home.html';
            }
        });
    }
});
