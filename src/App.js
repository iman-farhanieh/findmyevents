import React, { Fragment } from 'react';
import { Provider } from 'react-redux';
import store from './store';
import SearchBar from './components/layout/SearchBar';
import Logs from './components/logs/Logs';
import AddBtn from './components/layout/AddBtn';
import AddLogModal from './components/logs/AddLogModal';
import EditLogModal from './components/logs/EditLogModal';
import './App.css';

const App = () => {
  return (
    <Provider store={store}>
      <Fragment>
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
          <div className="container">
            <span className="navbar-brand">
              <i className="bi bi-calendar-event me-2"></i>
              FindMyEvents
            </span>
          </div>
        </nav>
        
        <div className="container">
          <SearchBar />
          <Logs />
          <AddBtn />
        </div>

        <AddLogModal />
        <EditLogModal />
      </Fragment>
    </Provider>
  );
};

export default App;