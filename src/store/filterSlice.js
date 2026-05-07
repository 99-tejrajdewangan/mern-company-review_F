import { createSlice } from '@reduxjs/toolkit';

const filterSlice = createSlice({
  name: 'filters',
  initialState: {
    name: '',
    city: '',
  },
  reducers: {
    setCompanyNameFilter: (state, action) => {
      state.name = action.payload;
    },
    setCityFilter: (state, action) => {
      state.city = action.payload;
    },
    resetFilters: (state) => {
      state.name = '';
      state.city = '';
    },
  },
});

export const { setCompanyNameFilter, setCityFilter, resetFilters } = filterSlice.actions;
export default filterSlice.reducer;