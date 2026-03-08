import { useState, useEffect } from 'react';
import axios from 'axios';

const NotesManager = () => {
  const [notes, setNotes] = useState([]);
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get('/api/notes');
      setNotes(response.data.notes);
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (editingId) {
        await axios.put(`/api/notes/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post('/api/notes', formData);
      }
      
      setFormData({ title: '', content: '' });
      fetchNotes();
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (note) => {
    setFormData({ title: note.title, content: note.content });
    setEditingId(note.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await axios.delete(`/api/notes/${id}`);
        fetchNotes();
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2 className='text-2xl font-bold text-white'>Notes Manager</h2>
      
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Note Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
          />
        </div>

        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Note Content"
            value={formData.content}
            onChange={(e) => setFormData({...formData, content: e.target.value})}
            rows="3"
            required
          />
        </div>

        <button type="submit" className="mx-0 btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : (editingId ? 'Update Note' : 'Create Note')}
        </button>

        {editingId && (
          <button 
            type="button" 
            className="btn btn-secondary ms-2"
            onClick={() => {
              setEditingId(null);
              setFormData({ title: '', content: '' });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="row">
        {notes.map(note => (
          <div key={note.id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{note.title}</h5>
                <p className="card-text">{note.content}</p>
                <small className="text-muted">
                  Created: {new Date(note.createdAt).toLocaleString()}
                </small>
                <div className="mt-2">
                  <button 
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleEdit(note)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(note.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesManager;