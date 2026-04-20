import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Login from './Login';
import App from './App';
import AdminPanel from './AdminPanel';
import StudentDashboard from './StudentDashboard';

function Root() {
const [screen, setScreen] = useState('home'); 

return (
    <React.StrictMode>
    {screen === 'home' && <App onGoToLogin={() => setScreen('login')} />}
    {screen === 'login' && <Login onLoginSuccess={() => setScreen('dashboard')} />}

    {screen === 'dashboard' && (
<div style={{ color: 'white', textAlign: 'center', marginTop: '100px' }}>
    {localStorage.getItem('userRole') === 'Admin' ? (
    <AdminPanel />
    ) : (
    <StudentDashboard /> 
    )}

    <button 
    onClick={() => {
        localStorage.clear(); 
        setScreen('home'); 
    }}
    style={{ marginTop: '30px', padding: '10px 20px', cursor: 'pointer' }}>
    Выйти
    </button>
</div>
)}
    </React.StrictMode>
);
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Root />);