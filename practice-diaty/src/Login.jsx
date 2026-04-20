import React, { useState } from 'react';

function Login({ onLoginSuccess }) { 
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
            try {
                const response = await fetch('https://localhost:44332/api/Auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ login: login, password: password }),
            });

    if (response.ok) {
        const data = await response.json();
        console.log("Ответ сервера:", data);
        const userId = data.id || data.Id;
        const role = data.role || data.userRole || data.UserRole;
        const name = data.fullName || data.FullName;
        if (userId) {
        localStorage.setItem('userRole', role);
        localStorage.setItem('userId', userId);
        localStorage.setItem('fullName', name);
        onLoginSuccess(); 
        } else {
        alert('Ошибка! Сервер не передал ID пользователя');
        }
    } else {
        alert('Неверный логин или пароль');
    }
    } catch (error) {
    console.error('Ошибка сети:', error);
    alert('Проверить запущен Visual Studio!');
    }
};

return (
    <div style={authContainerStyle}>
    <form onSubmit={handleLogin} style={formStyle}>
        <h2>Авторизация</h2>
        <input 
        type="text" 
        placeholder="Логин" 
        value={login}
        onChange={(e) => setLogin(e.target.value)}
        style={inputStyle}/>
        <input 
        type="password" 
        placeholder="Пароль" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}/>
        <button type="submit" style={btnStyle}>Войти</button>
    </form>
    </div>
);
}

const authContainerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#1a1a1a' };
const formStyle = { background: '#2a2a2a', padding: '40px', borderRadius: '15px', display: 'flex', flexDirection: 'column', gap: '15px', color: 'white' };
const inputStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #444' };
const btnStyle = { padding: '10px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };

export default Login;