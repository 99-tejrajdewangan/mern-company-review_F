import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCompanies, fetchCompanyById, createCompany } from '../services/api';
import toast from 'react-hot-toast';

export const getCompanies = createAsyncThunk(
  'companies/getCompanies',
  async (filters, { rejectWithValue }) => {
    try {
      const response = await fetchCompanies(filters);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch companies');
    }
  }
);

export const getCompanyById = createAsyncThunk(
  'companies/getCompanyById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetchCompanyById(id);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch company');
    }
  }
);

export const addCompany = createAsyncThunk(
  'companies/addCompany',
  async (companyData, { rejectWithValue, dispatch }) => {
    try {
      const response = await createCompany(companyData);
      toast.success('Company added successfully!');
      dispatch(getCompanies());
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add company');
      return rejectWithValue(error.response?.data?.message || 'Failed to add company');
    }
  }
);

const companySlice = createSlice({
  name: 'companies',
  initialState: {
    companies: [],
    selectedCompany: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedCompany: (state) => {
      state.selectedCompany = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCompanies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.companies = action.payload;
      })
      .addCase(getCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getCompanyById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCompanyById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCompany = action.payload;
      })
      .addCase(getCompanyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addCompany.pending, (state) => {
        state.loading = true;
      })
      .addCase(addCompany.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedCompany } = companySlice.actions;
export default companySlice.reducer;