import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getLogs } from '../../actions/logActions';
import LogItem from './LogItem';
import Preloader from '../layout/Preloader';

const Logs = ({ log: { logs, loading }, getLogs }) => {
  useEffect(() => {
    getLogs();
    // eslint-disable-next-line
  }, []);

  if (loading || logs === null) {
    return <Preloader />;
  }
const logsToDisplay = Array.isArray(logs) ? logs : (logs ? [logs] : []);
  return (
    <div className="logs-container">
      <h2 className="mb-4">System Events</h2>
      {logsToDisplay.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-calendar-x" style={{ fontSize: '4rem', color: '#ccc' }}></i>
          <p className="mt-3 text-muted">No events to show...</p>
        </div>
      ) : (
        <div className="row">
          {logsToDisplay.map(log => (
            <LogItem key={log.id} log={log} />
          ))}
        </div>
      )}
    </div>
  );
};

Logs.propTypes = {
  log: PropTypes.object.isRequired,
  getLogs: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
  log: state.log
});

export default connect(mapStateToProps, { getLogs })(Logs);