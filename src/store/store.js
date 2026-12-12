
import { configureStore } from '@reduxjs/toolkit';

import evenementReducer from './slices/evenements_slice';
import authReducer from './slices/auth_slice';
import filtresReducer from './slices/filtres_slice';

const store = configureStore({
  reducer: {
    evenements: evenementReducer,
    auth: authReducer,
    filtres: filtresReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
