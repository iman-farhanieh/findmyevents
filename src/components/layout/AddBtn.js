import React from 'react';

const AddBtn = () => {
  return (
    <div className="fab-btn">
      <button
        className="btn btn-primary btn-lg rounded-circle"
        data-bs-toggle="modal"
        data-bs-target="#add-log-modal"
        style={{ width: '60px', height: '60px' }}
      >
        <i className="bi bi-plus-lg"></i>
      </button>
    </div>
  );
};

export default AddBtn;