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
} from '../actions/types';

const initialState = {
  logs: [],
  allLogs: [], 
  current: null,
  loading: false,
  error: null
};

export default (state = initialState, action) => {
  switch (action.type) {
    case GET_LOGS:
      return {
        ...state,
        logs: action.payload,
        allLogs: action.payload, 
        loading: false
      };
    case ADD_LOG:
      return {
        ...state,
        logs: [action.payload, ...state.logs],
        allLogs: [action.payload, ...state.allLogs], 
        loading: false
      };
    case DELETE_LOG:
      return {
        ...state,
        logs: state.logs.filter(log => log.id !== action.payload),
        allLogs: state.allLogs.filter(log => log.id !== action.payload), 
        loading: false
      };
    case UPDATE_LOG:
      return {
        ...state,
        logs: state.logs.map(log =>
          log.id === action.payload.id ? action.payload : log
        ),
        allLogs: state.allLogs.map(log =>
          log.id === action.payload.id ? action.payload : log
        ), 
        loading: false
      };
    case SEARCH_LOGS:
      const searchText = action.payload.toLowerCase();
      return {
        ...state,
        logs: searchText === '' 
          ? state.allLogs 
          : state.allLogs.filter(log => 
              log.title.toLowerCase().includes(searchText) ||
              log.message.toLowerCase().includes(searchText) ||
              log.category.toLowerCase().includes(searchText)
            ),
        loading: false
      };
    case SET_CURRENT:
      return {
        ...state,
        current: action.payload
      };
    case CLEAR_CURRENT:
      return {
        ...state,
        current: null
      };
    case SET_LOADING:
      return {
        ...state,
        loading: true
      };
    case LOGS_ERROR:
      console.error(action.payload);
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    default:
      return state;
  }
};