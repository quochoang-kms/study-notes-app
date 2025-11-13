import React, { useState, useEffect } from 'react';
import { getNotes, saveNotes, deleteNote } from '../services/storageService';
import './NotesList.css';

function NotesList({ subject, onBack }) {
  const [notes, setNotes] = useState([]);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadNotes();
  }, [subject]);

  const loadNotes = async () => {
    setIsLoading(true);
    const loadedNotes = await getNotes(subject.id);
    setNotes(loadedNotes);
    setIsLoading(false);
  };

  const handleAddNote = async (e) => {
    e.preventDefault();

    if (!newNoteTitle.trim() || !newNoteContent.trim()) {
      alert('Vui lòng nhập đầy đủ tiêu đề và nội dung!');
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      title: newNoteTitle,
      content: newNoteContent,
      createdAt: new Date().toISOString()
    };

    const updatedNotes = [newNote, ...notes];
    await saveNotes(subject.id, updatedNotes);
    setNotes(updatedNotes);
    setNewNoteTitle('');
    setNewNoteContent('');
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm('Bạn có chắc muốn xóa ghi chú này?')) {
      await deleteNote(subject.id, noteId);
      setNotes(notes.filter(note => note.id !== noteId));
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="notes-container">
      <header className="notes-header" style={{ backgroundColor: subject.color }}>
        <button className="back-button" onClick={onBack}>
          ← Quay lại
        </button>
        <div className="subject-title">
          <span className="subject-icon-large">{subject.icon}</span>
          <h1>{subject.name}</h1>
        </div>
      </header>

      <div className="notes-content">
        <div className="add-note-section">
          <h2>✏️ Thêm ghi chú mới</h2>
          <form onSubmit={handleAddNote} className="note-form">
            <input
              type="text"
              placeholder="Tiêu đề ghi chú..."
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              className="note-input"
            />
            <textarea
              placeholder="Nội dung ghi chú..."
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              className="note-textarea"
              rows="5"
            />
            <button type="submit" className="add-note-button" style={{ backgroundColor: subject.color }}>
              Thêm ghi chú
            </button>
          </form>
        </div>

        <div className="notes-list-section">
          <h2>📋 Danh sách ghi chú ({notes.length})</h2>

          {isLoading ? (
            <div className="loading">Đang tải...</div>
          ) : notes.length === 0 ? (
            <div className="empty-state">
              <p>Chưa có ghi chú nào. Hãy thêm ghi chú đầu tiên!</p>
            </div>
          ) : (
            <div className="notes-grid">
              {notes.map((note) => (
                <div key={note.id} className="note-card">
                  <div className="note-card-header">
                    <h3>{note.title}</h3>
                    <button
                      className="delete-button"
                      onClick={() => handleDeleteNote(note.id)}
                    >
                      🗑️
                    </button>
                  </div>
                  <p className="note-content">{note.content}</p>
                  <div className="note-date">{formatDate(note.createdAt)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotesList;