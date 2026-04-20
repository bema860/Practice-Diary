import React from 'react';
import StudentCard from './StudentCard';

function StudentDashboard() {
const storageUserId = localStorage.getItem('userId');
const storageId = localStorage.getItem('id');

console.log("Содержимое localStorage 'userId':", storageUserId);
console.log("Содержимое localStorage 'id':", storageId);

const userId = storageUserId || storageId;

if (!userId || userId === "undefined") {
    return (
    <div style={{color: 'white', padding: '20px', textAlign: 'center'}}>
        <h2>Ошибка авторизации</h2>
        <p>ID пользователя не найден в системе. Попробуйте перезайти.</p>
        <button onClick={() => { localStorage.clear(); window.location.href = "/"; }}>
        Вернуться на главную
        </button>
    </div>
    );
}

return (
    <div style={{ padding: '20px' }}>
    <StudentCard 
        studentId={userId} 
        onBack={() => {
            localStorage.clear();
            window.location.href = "/";
        }} 
        isReadOnly={true} 
    />
    </div>
);
}

export default StudentDashboard;