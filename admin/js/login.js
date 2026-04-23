// 登录表单处理
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('error-message');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // 简单的登录验证（实际项目中应该使用后端验证）
        if (username === 'admin' && password === 'password') {
            // 登录成功，跳转到管理后台
            window.location.href = 'index.html';
        } else {
            // 登录失败，显示错误信息
            errorMessage.textContent = '用户名或密码错误';
        }
    });
}