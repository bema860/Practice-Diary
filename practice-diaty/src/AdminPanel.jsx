import React, { useState } from 'react';
import StudentList from './StudentList';
import StudentCard from './StudentCard'; 
import rectBackground from './rectangles.png';

function AdminPanel() {
const [selectedGroupId, setSelectedGroupId] = useState(null);
const [selectedStudentId, setSelectedStudentId] = useState(null);

const groups = [
    { id: 1, name: 'ПКСК-9-1-23' },
    { id: 2, name: 'ПКСК-9-2-23' }
];


    if (selectedStudentId) {
        return (
        <StudentCard 
        studentId={selectedStudentId} 
        onBack={() => setSelectedStudentId(null)} />
        );
    }

    if (selectedGroupId) {
    return (
    <div style={containerStyle}>
        <button onClick={() => setSelectedGroupId(null)} style={backBtnStyle}>
        Назад к списку групп
        </button>
        <StudentList 
        groupId={selectedGroupId} 
        onSelectStudent={(id) => setSelectedStudentId(id)} 
        />
    </div>
        );
    }

    return (
    <div style={containerStyle}>
    <img src={rectBackground} style={bgStyle} alt="background" />
    <div style={{ position: 'relative', zIndex: 1 }}>
        <h1 style={titleStyle}>Панель администратора</h1>
    <div style={gridStyle}>
        {groups.map((group) => (
            <div key={group.id} style={cardStyle}>
                    <div style={{fontSize: '40px'}}>👥</div>
                        <h2>{group.name}</h2>
                        <button 
                        style={openBtnStyle} 
                        onClick={() => setSelectedGroupId(group.id)}>
                </button>
            </div>
            ))}
                </div>
            </div>
        </div>
    );
}
const containerStyle = { position: 'relative', minHeight: '100vh', padding: '40px', color: 'white', backgroundColor: '#1a1a1a' };
const bgStyle = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0, opacity: 0.3 };
const gridStyle = { display: 'flex', gap: '20px', marginTop: '30px' };
const cardStyle = { background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '15px', textAlign: 'center', width: '200px' };
const openBtnStyle = { background: '#4CAF50', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer' };
const backBtnStyle = { background: 'none', border: '1px solid white', color: 'white', padding: '5px 15px', marginBottom: '20px', cursor: 'pointer' };
const titleStyle = { fontSize: '2.5rem', fontWeight: 'bold' };

export default AdminPanel;