import React from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { deleteLog, setCurrent } from '../../actions/logActions';

const LogItem = ({ log, deleteLog, setCurrent }) => {
  const onDelete = () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      deleteLog(log.id);
    }
  };

  const getCategoryColor = category => {
    const colors = {
      Music: 'primary',
      Sports: 'success',
      Technology: 'info',
      Arts: 'warning',
      Food: 'danger'
    };
    return colors[category] || 'secondary';
  };

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm hover-shadow">
        <div className={`card-header bg-${getCategoryColor(log.category)} text-white`}>
          <div className="d-flex justify-content-between align-items-center">
            <span>
              <i className="bi bi-calendar-event me-2"></i>
              {log.category}
            </span>
            <button
              className="btn btn-sm btn-light"
              onClick={onDelete}
              title="Delete Event"
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        </div>
        <div className="card-body log-item" onClick={() => setCurrent(log)}>
          <h5 className="card-title">{log.title}</h5>
          <p className="card-text text-muted small">{log.message}</p>
          {log.attention && (
            <span className="badge bg-danger">Attention Required</span>
          )}
          <div className="mt-3">
            <p className="mb-0">
              <i className="bi bi-clock me-2 text-primary"></i>
              <small>{new Date(log.date).toLocaleString()}</small>
            </p>
          </div>
        </div>
        <div className="card-footer bg-transparent border-top-0">
          <button
            className="btn btn-outline-primary btn-sm w-100"
            data-bs-toggle="modal"
            data-bs-target="#edit-log-modal"
            onClick={() => setCurrent(log)}
          >
            Edit Event
          </button>
        </div>
      </div>
    </div>
  );
};

LogItem.propTypes = {
  log: PropTypes.object.isRequired,
  deleteLog: PropTypes.func.isRequired,
  setCurrent: PropTypes.func.isRequired
};

export default connect(null, { deleteLog, setCurrent })(LogItem);