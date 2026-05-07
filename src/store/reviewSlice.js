import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchReviews, createReview, likeReview } from '../services/api';
import toast from 'react-hot-toast';

export const getReviews = createAsyncThunk(
  'reviews/getReviews',
  async ({ companyId, sort }, { rejectWithValue }) => {
    try {
      const response = await fetchReviews(companyId, sort);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reviews');
    }
  }
);

export const addReview = createAsyncThunk(
  'reviews/addReview',
  async (reviewData, { rejectWithValue, dispatch }) => {
    try {
      const response = await createReview(reviewData);
      toast.success('Review added successfully!');
      dispatch(getReviews({ companyId: reviewData.companyId, sort: 'date' }));
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add review');
      return rejectWithValue(error.response?.data?.message || 'Failed to add review');
    }
  }
);

export const likeReviewById = createAsyncThunk(
  'reviews/likeReview',
  async ({ reviewId, companyId, currentSort }, { rejectWithValue, dispatch }) => {
    try {
      await likeReview(reviewId);
      toast.success('Review liked!');
      dispatch(getReviews({ companyId, sort: currentSort }));
      return reviewId;
    } catch (error) {
      toast.error('Failed to like review');
      return rejectWithValue(error.response?.data?.message || 'Failed to like review');
    }
  }
);

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: {
    reviews: [],
    loading: false,
    error: null,
    currentSort: 'date',
  },
  reducers: {
    setCurrentSort: (state, action) => {
      state.currentSort = action.payload;
    },
    clearReviews: (state) => {
      state.reviews = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(getReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addReview.pending, (state) => {
        state.loading = true;
      })
      .addCase(addReview.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addReview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(likeReviewById.pending, (state) => {
        state.loading = true;
      })
      .addCase(likeReviewById.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(likeReviewById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentSort, clearReviews } = reviewSlice.actions;
export default reviewSlice.reducer;