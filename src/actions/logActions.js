import {
  GET_LOGS,
  SET_LOADING,
  LOGS_ERROR,
  ADD_LOG,
  DELETE_LOG,
  UPDATE_LOG,
  SEARCH_LOGS,
  SET_CURRENT,
  CLEAR_CURRENT
} from './types';

// Get logs from server
export const getLogs = () => async dispatch => {
  try {
    dispatch(setLoading());

    const res = await fetch('/logs');
    const data = await res.json();

    dispatch({
      type: GET_LOGS,
      payload: data
    });
  } catch (err) {
    dispatch({
      type: LOGS_ERROR,
      payload: err.response ? err.response.statusText : 'Network Error'
    });
  }
};

// Add new log
export const addLog = log => async dispatch => {
  try {
    dispatch(setLoading());

    const res = await fetch('/logs', {
      method: 'POST',
      body: JSON.stringify({
        ...log,
        date: new Date().toISOString()
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const data = await res.json();

    dispatch({
      type: ADD_LOG,
      payload: data
    });
  } catch (err) {
    dispatch({
      type: LOGS_ERROR,
      payload: err.response ? err.response.statusText : 'Network Error'
    });
  }
};

// Delete log
export const deleteLog = id => async dispatch => {
  try {
    dispatch(setLoading());

    await fetch(`/logs/${id}`, {
      method: 'DELETE'
    });

    dispatch({
      type: DELETE_LOG,
      payload: id
    });
  } catch (err) {
    dispatch({
      type: LOGS_ERROR,
      payload: err.response ? err.response.statusText : 'Network Error'
    });
  }
};

// Update log
export const updateLog = log => async dispatch => {
  try {
    dispatch(setLoading());

    const res = await fetch(`/logs/${log.id}`, {
      method: 'PUT',
      body: JSON.stringify(log),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const data = await res.json();

    dispatch({
      type: UPDATE_LOG,
      payload: data
    });
  } catch (err) {
    dispatch({
      type: LOGS_ERROR,
      payload: err.response ? err.response.statusText : 'Network Error'
    });
  }
};

// Search logs
export const searchLogs = text => async dispatch => {
  try {
    dispatch(setLoading());

    dispatch({
      type: SEARCH_LOGS,
      payload: text
    });
  } catch (err) {
    dispatch({
      type: LOGS_ERROR,
      payload: err.response ? err.response.statusText : 'Network Error'
    });
  }
};

// Set current log
export const setCurrent = log => {
  return {
    type: SET_CURRENT,
    payload: log
  };
};

// Clear current log
export const clearCurrent = () => {
  return {
    type: CLEAR_CURRENT
  };
};

// Set loading to true
export const setLoading = () => {
  return {
    type: SET_LOADING
  };
};