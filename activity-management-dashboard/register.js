document.addEventListener('DOMContentLoaded', () => {
    const registerBtn = document.getElementById('btn-register-submit');
    const supabase = window.supabaseClient;

    if (registerBtn) {
        registerBtn.addEventListener('click', async () => {
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-pwd').value;

            if (!email || !password) {
                alert('โปรดระบุอีเมลและรหัสผ่าน');
                return;
            }

            if (password.length < 6) {
                alert('รหัสผ่านควรมีความยาวอย่างน้อย 6 ตัวอักษร');
                return;
            }

            registerBtn.disabled = true;
            registerBtn.textContent = 'กำลังลงทะเบียน...';

            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
            });

            if (error) {
                alert('การลงทะเบียนล้มเหลว: ' + error.message);
                registerBtn.disabled = false;
                registerBtn.textContent = 'ลงทะเบียน';
            } else {
                alert('ลงทะเบียนสำเร็จ! กรุณาตรวจสอบอีเมลของคุณเพื่อยืนยันบัญชี (หากเปิดใช้งาน email confirmation)');
                window.location.href = 'login.html';
            }
        });
    }
});
