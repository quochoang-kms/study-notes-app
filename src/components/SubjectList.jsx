import React, { useState } from 'react';
import './SubjectList.css';

const PREDEFINED_SUBJECTS = [
  { id: 'math', name: 'Toán học', icon: '🔢', color: '#4CAF50' },
  { id: 'physics', name: 'Vật lý', icon: '⚛️', color: '#2196F3' },
  { id: 'chemistry', name: 'Hóa học', icon: '🧪', color: '#FF9800' },
  { id: 'english', name: 'Tiếng Anh', icon: '🇬🇧', color: '#E91E63' },
  { id: 'literature', name: 'Ngữ văn', icon: '📚', color: '#9C27B0' },
  { id: 'computer-science', name: 'Tin học', icon: '💻', color: '#00BCD4' },
  { id: 'history', name: 'Lịch sử', icon: '🏛️', color: '#795548' },
  { id: 'geography', name: 'Địa lý', icon: '🌍', color: '#607D8B' }
];

function SubjectList({ onSelectSubject }) {
  const [subjects] = useState(PREDEFINED_SUBJECTS);

  return (
    <div className="subject-list-container">
      <header className="app-header">
        <h1>📝 Study Notes</h1>
        <p>Chọn môn học để bắt đầu ghi chú</p>
      </header>

      <div className="subjects-grid">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="subject-card"
            style={{ borderLeftColor: subject.color }}
            onClick={() => onSelectSubject(subject)}
          >
            <div className="subject-icon" style={{ backgroundColor: subject.color }}>
              {subject.icon}
            </div>
            <div className="subject-info">
              <h3>{subject.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubjectList;