import { configureStore } from '@reduxjs/toolkit';
import companyReducer from './companySlice';
import reviewReducer from './reviewSlice';
import filterReducer from './filterSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    companies: companyReducer,
    reviews: reviewReducer,
    filters: filterReducer,
    auth: authReducer,
  },
});