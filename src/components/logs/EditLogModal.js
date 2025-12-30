import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { updateLog, clearCurrent } from '../../actions/logActions';

const EditLogModal = ({ current, updateLog, clearCurrent }) => {
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    category: 'Music',
    attention: false
  });

  useEffect(() => {
    if (current) {
      setFormData({
        title: current.title,
        message: current.message,
        category: current.category,
        attention: current.attention
      });
    }
  }, [current]);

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
      updateLog({
        ...formData,
        id: current.id,
        date: current.date
      });

      // Close modal
      const modalElement = document.getElementById('edit-log-modal');
      const modal = window.bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();

      clearCurrent();
    }
  };

  return (
    <div className="modal fade" id="edit-log-modal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">Edit Event</h5>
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
                id="attention-edit"
              />
              <label className="form-check-label" htmlFor="attention-edit">
                Needs Attention
              </label>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={onSubmit}>
              Update Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

EditLogModal.propTypes = {
  current: PropTypes.object,
  updateLog: PropTypes.func.isRequired,
  clearCurrent: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
  current: state.log.current
});

export default connect(mapStateToProps, { updateLog, clearCurrent })(EditLogModal);