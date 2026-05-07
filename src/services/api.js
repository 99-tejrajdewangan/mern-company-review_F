import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true  // Important for cookies
});

// Companies
export const fetchCompanies = (params) => API.get('/companies', { params });
export const fetchCompanyById = (id) => API.get(`/companies/${id}`);
export const createCompany = (companyData) => API.post('/companies', companyData);

// Reviews
export const fetchReviews = (companyId, sort) => 
  API.get('/reviews', { params: { companyId, sort } });
export const createReview = (reviewData) => API.post('/reviews', reviewData);
export const likeReview = (reviewId) => API.post(`/reviews/${reviewId}/like`);

export default API;