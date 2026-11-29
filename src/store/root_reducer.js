import { combineReducers } from 'redux';
import organisateur_reducer from './organisateur/organisateur_reducer';
import public_reducer from './public/public_reducer'
const rootReducer = combineReducers({
  public: public_reducer
});

export default rootReducer;