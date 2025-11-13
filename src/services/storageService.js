import { Preferences } from '@capacitor/preferences';

// Lưu ghi chú cho một môn học
export const saveNotes = async (subject, notes) => {
  try {
    await Preferences.set({
      key: `notes_${subject}`,
      value: JSON.stringify(notes)
    });
    return true;
  } catch (error) {
    console.error('Error saving notes:', error);
    return false;
  }
};

// Lấy ghi chú của một môn học
export const getNotes = async (subject) => {
  try {
    const { value } = await Preferences.get({ key: `notes_${subject}` });
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Error getting notes:', error);
    return [];
  }
};

// Xóa một ghi chú
export const deleteNote = async (subject, noteId) => {
  try {
    const notes = await getNotes(subject);
    const updatedNotes = notes.filter(note => note.id !== noteId);
    await saveNotes(subject, updatedNotes);
    return true;
  } catch (error) {
    console.error('Error deleting note:', error);
    return false;
  }
};

// Lấy tất cả môn học có ghi chú
export const getAllSubjects = async () => {
  try {
    const { keys } = await Preferences.keys();
    return keys
      .filter(key => key.startsWith('notes_'))
      .map(key => key.replace('notes_', ''));
  } catch (error) {
    console.error('Error getting subjects:', error);
    return [];
  }
};