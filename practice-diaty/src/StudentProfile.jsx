import React, { useState, useEffect } from 'react';

function StudentProfile({ studentId }) {
const [student, setStudent] = useState(null);
const [editData, setEditData] = useState({
    businessCharacteristic: '',
    grade: '',
    taskText: ''
});


useEffect(() => {
    fetch(`https://localhost:44332/api/Users/${studentId}`)
    .then(res => res.json())
    .then(data => {
        setStudent(data);
        setEditData({
        businessCharacteristic: data.businessCharacteristic || '',
        grade: data.grade || '',
        taskText: data.taskText || ''
        });
    });
}, [studentId]);

const handleSave = async () => {
    const response = await fetch(`https://localhost:44332/api/Users/update-info/${studentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(editData)
    });

    if (response.ok) alert("Данные обновлены!");
};

if (!student) return <p>Загрузка...</p>;

return (
    <div style={cardStyle}>
    <h2>Карточка студента: {student.fullName}</h2>
    <p><strong>Дата начала:</strong> {student.startDate || 'Не установлена'}</p>
    <p><strong>Дата конца:</strong> {student.endDate || 'Не установлена'}</p>
    <div style={fieldStyle}>
        <label>Задание:</label>
        <textarea 
        value={editData.taskText} 
        onChange={(e) => setEditData({...editData, taskText: e.target.value})} 
        />
    </div>

    <div style={fieldStyle}>
        <label>Характеристика от предприятия:</label>
        <textarea 
        value={editData.businessCharacteristic} 
        onChange={(e) => setEditData({...editData, businessCharacteristic: e.target.value})} 
        />
    </div>

    <div style={fieldStyle}>
        <label>Оценка:</label>
        <input 
        type="number" 
        value={editData.grade} 
        onChange={(e) => setEditData({...editData, grade: e.target.value})} 
        />
    </div>

    <button onClick={handleSave} style={saveBtnStyle}>Сохранить изменения</button>
    </div>
);
}