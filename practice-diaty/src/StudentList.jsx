import React, { useEffect, useState } from 'react';

function StudentList({ groupId, onSelectStudent, onBack }) { 
const [students, setStudents] = useState([]);

useEffect(() => {
    fetch(`https://localhost:44332/api/Users/byGroup/${groupId}`)
    .then(res => res.json())
    .then(data => setStudents(data))
    .catch(err => console.error("Ошибка загрузки студентов:", err));
    }, [groupId]);

return (
    <div style={containerStyle}>
    <button onClick={onBack} style={backBtnStyle}>← Назад к группам</button>
    <h2 style={titleStyle}>Список студентов</h2>
    <div style={listContainerStyle}>
        {students.map((student, index) => (
        <div key={student.id} style={studentCardStyle}>
            <div style={infoStyle}>
            <span style={numberStyle}>{index + 1}</span>
            <span style={nameStyle}>{student.fullName}</span>
            </div>
            <button onClick={() => onSelectStudent(student.id)} style={actionBtnStyle}>
            Открыть карточку
            </button>
        </div>
        ))}
    </div>
    </div>
);
}

const containerStyle = { minHeight: '100vh', padding: '60px 40px', color: 'white', backgroundColor: '#1a1a1a' };
const titleStyle = { fontSize: '2.5rem', fontWeight: '800', margin: '20px 0' };
const backBtnStyle = { background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.3)', color: 'white', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer' };
const listContainerStyle = { display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '800px' };
const studentCardStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255, 255, 255, 0.05)', padding: '20px', borderRadius: '15px' };
const infoStyle = { display: 'flex', alignItems: 'center', gap: '20px' };
const numberStyle = { fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.5)' };
const nameStyle = { fontSize: '1.2rem' };
const actionBtnStyle = { background: '#fff', color: '#000', border: 'none', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' };

export default StudentList;