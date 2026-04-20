
import React, { useState, useEffect } from 'react';

const StudentCard = ({ studentId, onBack, isReadOnly = false }) => {
    const [student, setStudent] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (studentId) {
            fetch(`https://localhost:44332/api/Users/${studentId}`)
                .then(res => res.json())
                .then(data => setStudent(data))
                .catch(err => console.error("Ошибка загрузки данных:", err));
        }
    }, [studentId]);
    useEffect(() => {
        if (studentId && studentId !== "null" && studentId !== "undefined") {
            console.log("Студент загружает данные для ID:", studentId);
            fetch(`https://localhost:44332/api/Users/${studentId}`)
                .then(res => {
                    if (!res.ok) throw new Error("Пользователь не найден");
                    return res.json();
                })
                .then(data => {
                    console.log("Данные получены:", data);
                    setStudent(data);
                })
                .catch(err => console.error("Ошибка запроса:", err));
        }
    }, [studentId]);
    const handleSave = async () => {
        try {
            const res = await fetch(`https://localhost:44332/api/Users/update-info/${studentId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
            if (res.ok) {
                setIsEditing(false);
                alert("Изменения сохранены! Студент увидит их при входе.");
            }
        } catch (err) {
            alert("Ошибка при сохранении");
        }
    };

    if (!student) return <div style={{color: 'white', padding: '20px'}}>Загрузка данных студента...</div>;

    return (
        <div style={cardStyle}>
            <h1 style={{textAlign: 'center', color: '#2c3e50', margin: '0 0 20px 0'}}>Личная карточка студента</h1>
            
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                <div>
                    <h2 style={{margin: 0, color: '#34495e'}}>{student.fullName}</h2>
                    <p style={{color: '#7f8c8d'}}>ID студента: {studentId}</p>
                </div>
                {!isReadOnly && (
                    <button onClick={() => setIsEditing(!isEditing)} style={editBtnStyle}>
                        {isEditing ? ' Отмена' : '✏️ Редактировать'}
                    </button>
                )}
            </div>

            <table style={tableStyle}>
                <thead>
                    <tr style={{background: '#f8f9fa'}}>
                        <th style={thStyle}>Дата</th>
                        <th style={thStyle}>Программа практики</th>
                        <th style={thStyle}>Кол. часов</th>
                    </tr>
                </thead>
                <tbody>
                <tr><td style={tdStyle}>30.03.2026</td><td style={tdStyle}>Изучение инструкций по охране труда</td><td style={tdStyle}>6</td></tr>
                <tr><td style={tdStyle}>31.03.2026</td><td style={tdStyle}>Знакомтсво с структурой и инфроструктурой организации</td><td style={tdStyle}>6</td></tr>
                <tr><td style={tdStyle}>01.04.2026</td><td style={tdStyle}>Описание структуры предприятия. Изучение нормативной документации предприятия</td><td style={tdStyle}>6</td></tr>
                <tr><td style={tdStyle}>02.04.2026</td><td style={tdStyle}>Ознакомление с перечнем и и конфигурацией средств вычислительной техники, архитектурой сети</td><td style={tdStyle}>6</td></tr>
                <tr><td style={tdStyle}>03.04.2026</td><td style={tdStyle}>Оформление сертификации требований</td><td style={tdStyle}>6</td></tr>
                <tr><td style={tdStyle}>06.04.2026 - 07.04.2026</td><td style={tdStyle}>Планирование разработки и проектирование портфолио</td><td style={tdStyle}>12</td></tr>
                <tr><td style={tdStyle}>08.04.2026 - 10.04.2026</td><td style={tdStyle}>Изучение интегрированной среды программирование. Составление требований к программному продукт</td><td style={tdStyle}>18</td></tr>
                <tr><td style={tdStyle}>13.04.2026- 15.04.2026</td><td style={tdStyle}>Выполнение визуального моделирования. Выбор среды и языка программирования. Разработка программных модулей</td><td style={tdStyle}>18</td></tr>
                <tr><td style={tdStyle}>16.04.2026 - 21.04.2026</td><td style={tdStyle}>Проектирование моделей программного обеспечения</td><td style={tdStyle}>24</td></tr>
                <tr><td style={tdStyle}>22.04.2026 - 24.04.2026</td><td style={tdStyle}>Разработка кода программного модуля на современных языках программирования</td><td style={tdStyle}>12</td></tr>
                <tr><td style={tdStyle}>27.04.2026 - 28.04.2026</td><td style={tdStyle}>Проведение отладки отдельных модулей программного продукта</td><td style={tdStyle}>12</td></tr>
                <tr><td style={tdStyle}>29.04.2026 - 30.04.2026</td><td style={tdStyle}>Тестирование и оптимазация</td><td style={tdStyle}>12</td></tr>
                <tr><td style={tdStyle}>11.05.2026</td><td style={tdStyle}>Подведение итогов, презентация портфолио</td><td style={tdStyle}>6</td></tr>
                </tbody>
            </table>

            <div style={{marginTop: '20px', textAlign: 'left'}}>
                <label style={labelStyle}>Задание на практику:</label>
                <textarea 
                    disabled={!isEditing} // Студент не может писать здесь
                    style={textareaStyle}
                    value={student.taskText || ''}
                    onChange={e => setStudent({...student, taskText: e.target.value})}
                />

                <label style={labelStyle}>Оценка:</label>
                <select 
                    disabled={!isEditing} // Студент не может менять оценку
                    style={selectStyle}
                    value={student.grade || ''}
                    onChange={e => setStudent({...student, grade: e.target.value})}
                >
                    <option value="">Н/А</option>
                    <option value="3">3 (Удовлетворительно)</option>
                    <option value="4">4 (Хорошо)</option>
                    <option value="5">5 (Отлично)</option>
                </select>
            </div>

            <div style={footerStyle}>
                {!isReadOnly && isEditing && (
                    <button onClick={handleSave} style={saveBtnStyle}>Сохранить</button>
                )}
                
                <button onClick={onBack} style={exitBtnStyle}> Выйти</button>
            </div>
        </div>
    );
};
const cardStyle = { background: 'white', padding: '40px', borderRadius: '15px', maxWidth: '850px', margin: '20px auto', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', color: '#333', fontFamily: 'Arial, sans-serif' };
const tableStyle = { width: '100%', borderCollapse: 'collapse', marginTop: '20px' };
const thStyle = { padding: '12px', borderBottom: '2px solid #eee', textAlign: 'left', color: '#666' };
const tdStyle = { padding: '10px', borderBottom: '1px solid #eee' };
const labelStyle = { display: 'block', fontWeight: 'bold', marginTop: '15px', color: '#2c3e50' };
const textareaStyle = { width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', minHeight: '80px', marginTop: '5px', fontFamily: 'inherit' };
const selectStyle = { padding: '8px', width: '150px', borderRadius: '5px', border: '1px solid #ccc', marginTop: '5px' };
const footerStyle = { marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center' };
const editBtnStyle = { background: '#f1f1f1', border: '1px solid #ccc', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' };
const saveBtnStyle = { background: '#2ecc71', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
const exitBtnStyle = { background: '#e74c3c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };

export default StudentCard;
{/* <tr><td style={tdStyle}>30.03.2026</td><td style={tdStyle}>Изучение инструкций по охране труда</td><td style={tdStyle}>6</td></tr>
<tr><td style={tdStyle}>31.03.2026</td><td style={tdStyle}>Знакомтсво с структурой и инфроструктурой организации</td><td style={tdStyle}>6</td></tr>
<tr><td style={tdStyle}>01.04.2026</td><td style={tdStyle}>Описание структуры предприятия. Изучение нормативной документации предприятия</td><td style={tdStyle}>6</td></tr>
<tr><td style={tdStyle}>02.04.2026</td><td style={tdStyle}>Ознакомление с перечнем и и конфигурацией средств вычислительной техники, архитектурой сети</td><td style={tdStyle}>6</td></tr>
<tr><td style={tdStyle}>03.04.2026</td><td style={tdStyle}>Оформление сертификации требований</td><td style={tdStyle}>6</td></tr>
<tr><td style={tdStyle}>06.04.2026 - 07.04.2026</td><td style={tdStyle}>Планирование разработки и проектирование портфолио</td><td style={tdStyle}>12</td></tr>
<tr><td style={tdStyle}>08.04.2026 - 10.04.2026</td><td style={tdStyle}>Изучение интегрированной среды программирование. Составление требований к программному продукт</td><td style={tdStyle}>18</td></tr>
<tr><td style={tdStyle}>13.04.2026- 15.04.2026</td><td style={tdStyle}>Выполнение визуального моделирования. Выбор среды и языка программирования. Разработка программных модулей</td><td style={tdStyle}>18</td></tr>
<tr><td style={tdStyle}>16.04.2026 - 21.04.2026</td><td style={tdStyle}>Проектирование моделей программного обеспечения</td><td style={tdStyle}>24</td></tr>
<tr><td style={tdStyle}>22.04.2026 - 24.04.2026</td><td style={tdStyle}>Разработка кода программного модуля на современных языках программирования</td><td style={tdStyle}>12</td></tr>
<tr><td style={tdStyle}>27.04.2026 - 28.04.2026</td><td style={tdStyle}>Проведение отладки отдельных модулей программного продукта</td><td style={tdStyle}>12</td></tr>
<tr><td style={tdStyle}>29.04.2026 - 30.04.2026</td><td style={tdStyle}>Тестирование и оптимазация</td><td style={tdStyle}>12</td></tr>
<tr><td style={tdStyle}>11.05.2026</td><td style={tdStyle}>Подведение итогов, презентация портфолио</td><td style={tdStyle}>6</td></tr> */}