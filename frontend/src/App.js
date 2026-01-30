import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    message: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

  // Fetch all messages
  const fetchMessages = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/messages`);
      if (!response.ok) throw new Error('Failed to fetch messages');
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load messages on component mount
  useEffect(() => {
    fetchMessages();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Create new message
  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error('Failed to create message');
      await fetchMessages();
      setFormData({ firstName: '', lastName: '', message: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  // Update existing message
  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch(`${API_URL}/messages/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error('Failed to update message');
      await fetchMessages();
      setFormData({ firstName: '', lastName: '', message: '' });
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete message
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    setError('');
    try {
      const response = await fetch(`${API_URL}/messages/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete message');
      await fetchMessages();
    } catch (err) {
      setError(err.message);
    }
  };

  // Edit message (populate form)
  const handleEdit = (msg) => {
    setEditingId(msg.id);
    setFormData({
      firstName: msg.firstName,
      lastName: msg.lastName,
      message: msg.message
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ firstName: '', lastName: '', message: '' });
  };

  // Generate random data
  const handleGenerateRandom = async () => {
    setError('');
    try {
      const response = await fetch(`${API_URL}/messages/generate`, {
        method: 'POST'
      });
      if (!response.ok) throw new Error('Failed to generate random data');
      await fetchMessages();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Message Board</h1>
        
        {error && <div className="error">{error}</div>}

        {/* Form Section */}
        <div className="form-section">
          <h2>{editingId ? 'Edit Message' : 'Add New Message'}</h2>
          <form onSubmit={editingId ? handleUpdate : handleCreate}>
            <div className="form-group">
              <label>First Name:</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name:</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Message:</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows="4"
              />
            </div>
            <div className="button-group">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Message' : 'Create Message'}
              </button>
              {editingId && (
                <button type="button" onClick={handleCancelEdit} className="btn btn-secondary">
                  Cancel
                </button>
              )}
              <button type="button" onClick={handleGenerateRandom} className="btn btn-info">
                Generate Random Data
              </button>
            </div>
          </form>
        </div>

        {/* Messages List Section */}
        <div className="messages-section">
          <h2>Messages ({messages.length})</h2>
          <button onClick={fetchMessages} className="btn btn-refresh" disabled={loading}>
            {loading ? 'Loading...' : 'Refresh'}
          </button>
          
          {loading && messages.length === 0 ? (
            <p>Loading messages...</p>
          ) : messages.length === 0 ? (
            <p>No messages yet. Add one or generate random data!</p>
          ) : (
            <div className="messages-list">
              {messages.map((msg) => (
                <div key={msg.id} className="message-card">
                  <div className="message-header">
                    <span className="message-name">
                      {msg.firstName} {msg.lastName}
                    </span>
                    <span className="message-date">
                      {new Date(msg.date).toLocaleString()}
                    </span>
                  </div>
                  <div className="message-content">
                    {msg.message}
                  </div>
                  <div className="message-actions">
                    <button onClick={() => handleEdit(msg)} className="btn btn-edit">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(msg.id)} className="btn btn-delete">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;