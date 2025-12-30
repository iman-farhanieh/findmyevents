import React, { useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { addLog } from '../../actions/logActions';

const AddLogModal = ({ addLog }) => {
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    category: 'Music',
    attention: false
  });

  const { title, message, category, attention } = formData;

  const onChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const onSubmit = () => {
    if (title === '' || message === '') {
      alert('Please enter a title and message');
    } else {
      addLog(formData);
      
      // Clear form
      setFormData({
        title: '',
        message: '',
        category: 'Music',
        attention: false
      });

      // Close modal
      const modalElement = document.getElementById('add-log-modal');
      const modal = window.bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }
  };

  return (
    <div className="modal fade" id="add-log-modal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">Add New Event</h5>
            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label htmlFor="title" className="form-label">Event Title</label>
              <input
                type="text"
                name="title"
                value={title}
                onChange={onChange}
                className="form-control"
                placeholder="Enter event title"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                name="message"
                value={message}
                onChange={onChange}
                className="form-control"
                rows="4"
                placeholder="Enter event details"
              ></textarea>
            </div>

            <div className="mb-3">
              <label htmlFor="category" className="form-label">Category</label>
              <select
                name="category"
                value={category}
                onChange={onChange}
                className="form-select"
              >
                <option value="Music">Music</option>
                <option value="Sports">Sports</option>
                <option value="Technology">Technology</option>
                <option value="Arts">Arts</option>
                <option value="Food">Food</option>
              </select>
            </div>

            <div className="form-check">
              <input
                type="checkbox"
                name="attention"
                checked={attention}
                onChange={e => setFormData({ ...formData, attention: e.target.checked })}
                className="form-check-input"
                id="attention"
              />
              <label className="form-check-label" htmlFor="attention">
                Needs Attention
              </label>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={onSubmit}>
              Add Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

AddLogModal.propTypes = {
  addLog: PropTypes.func.isRequired
};

export default connect(null, { addLog })(AddLogModal);