import React, { useState } from 'react';
import SubjectList from './components/SubjectList';
import NotesList from './components/NotesList';
import './App.css';

function App() {
  const [selectedSubject, setSelectedSubject] = useState(null);

  const handleSelectSubject = (subject) => {
    setSelectedSubject(subject);
  };

  const handleBack = () => {
    setSelectedSubject(null);
  };

  return (
    <div className="App">
      {selectedSubject ? (
        <NotesList subject={selectedSubject} onBack={handleBack} />
      ) : (
        <SubjectList onSelectSubject={handleSelectSubject} />
      )}
    </div>
  );
}

export default App;