import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCompanyById, clearSelectedCompany } from '../store/companySlice';
import { getReviews, addReview, likeReviewById, setCurrentSort, clearReviews } from '../store/reviewSlice';
import StarRating from '../components/StarRating';
import ReviewCard from '../components/ReviewCard';
import Loader from '../components/Loader';
import { FaArrowLeft, FaMapMarkerAlt, FaCity, FaCalendarAlt, FaStar, FaRegBuilding } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

const CompanyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedCompany, loading: companyLoading } = useSelector((state) => state.companies);
  const { reviews, loading: reviewsLoading, currentSort } = useSelector((state) => state.reviews);
  const { user } = useSelector((state) => state.auth);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    fullName: '',
    subject: '',
    reviewText: '',
    rating: 0,
  });
  const [formErrors, setFormErrors] = useState({});
  
  useEffect(() => {
    dispatch(getCompanyById(id));
    dispatch(getReviews({ companyId: id, sort: currentSort }));
    
    return () => {
      dispatch(clearSelectedCompany());
      dispatch(clearReviews());
    };
  }, [dispatch, id, currentSort]);
  
  const handleSortChange = (e) => {
    const newSort = e.target.value;
    dispatch(setCurrentSort(newSort));
    dispatch(getReviews({ companyId: id, sort: newSort }));
  };
  
  const handleReviewChange = (e) => {
    setReviewForm({
      ...reviewForm,
      [e.target.name]: e.target.value,
    });
    if (formErrors[e.target.name]) {
      setFormErrors({
        ...formErrors,
        [e.target.name]: '',
      });
    }
  };
  
  const handleRatingChange = (rating) => {
    setReviewForm({ ...reviewForm, rating });
    if (formErrors.rating) {
      setFormErrors({ ...formErrors, rating: '' });
    }
  };
  
  const validateReviewForm = () => {
    const errors = {};
    if (!reviewForm.fullName.trim()) errors.fullName = 'Full name is required';
    if (!reviewForm.subject.trim()) errors.subject = 'Subject is required';
    if (!reviewForm.reviewText.trim()) errors.reviewText = 'Review text is required';
    if (reviewForm.rating === 0) errors.rating = 'Please select a rating';
    return errors;
  };
  
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const errors = validateReviewForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    const result = await dispatch(addReview({
      companyId: id,
      ...reviewForm,
    }));
    
    if (!result.error) {
      setReviewForm({ fullName: '', subject: '', reviewText: '', rating: 0 });
      setShowReviewForm(false);
      dispatch(getCompanyById(id));
      toast.success('Review added successfully!');
    }
  };
  
  const handleLike = (reviewId) => {
    if (!user) {
      toast.error('Please login to like reviews');
      return;
    }
    dispatch(likeReviewById({ reviewId, companyId: id, currentSort }));
  };
  
  if (companyLoading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <Loader />
    </div>
  );
  if (!selectedCompany) return (
    <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
      <FaRegBuilding className="text-5xl text-slate-300 mx-auto mb-4" />
      <h2 className="text-2xl font-semibold text-slate-700">Company not found</h2>
    </div>
  );
  
  const avgRating = selectedCompany.averageRating || 0;
  const totalReviews = selectedCompany.reviewCount || 0;
  
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors duration-200 group mb-2"
      >
        <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Back to companies</span>
      </button>
      
      {/* Company Header Card */}
      <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
        <div className="relative h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        <div className="px-6 pb-8 pt-0 relative">
          <div className="flex flex-col md:flex-row gap-6 -mt-12 md:items-end">
            <div className="w-28 h-28 rounded-2xl bg-white shadow-lg border-4 border-white overflow-hidden flex-shrink-0">
              <img
                src={selectedCompany.logo}
                alt={selectedCompany.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/128?text=Logo';
                }}
              />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-slate-800">{selectedCompany.name}</h1>
              <p className="text-slate-500 mt-2 max-w-2xl">{selectedCompany.description}</p>
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
                  <FaMapMarkerAlt className="text-indigo-400 text-xs" />
                  {selectedCompany.location}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
                  <FaCity className="text-indigo-400 text-xs" />
                  {selectedCompany.city}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
                  <FaCalendarAlt className="text-indigo-400 text-xs" />
                  Founded: {format(new Date(selectedCompany.foundedOn), 'dd MMM yyyy')}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2 bg-slate-50 p-4 rounded-2xl min-w-[140px]">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-extrabold text-indigo-600">{avgRating.toFixed(1)}</span>
                <div>
                  <StarRating rating={avgRating} size="large" />
                  <p className="text-xs text-slate-500 mt-1 text-center">{totalReviews} reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-wrap justify-between items-center gap-4">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <FaStar className="text-yellow-500" />
            Community Reviews ({totalReviews})
          </h2>
          <div className="flex gap-3">
            <select
              value={currentSort}
              onChange={handleSortChange}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 cursor-pointer"
            >
              <option value="date">Newest First</option>
              <option value="rating">Highest Rated</option>
              <option value="relevance">Most Relevant</option>
            </select>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-medium text-sm shadow-sm hover:bg-indigo-700 transition-colors"
            >
              {showReviewForm ? 'Cancel' : 'Write a Review'}
            </button>
          </div>
        </div>
        
        <div className="p-6">
          {/* Review Form */}
          {showReviewForm && (
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 mb-8 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-5">Share your experience</h3>
              <form onSubmit={handleSubmitReview} className="space-y-5">
                <div>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Your full name *"
                    value={reviewForm.fullName}
                    onChange={handleReviewChange}
                    className={`w-full rounded-xl border ${formErrors.fullName ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white'} px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition`}
                  />
                  {formErrors.fullName && <p className="text-red-500 text-xs mt-1 ml-1">{formErrors.fullName}</p>}
                </div>
                <div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Review subject *"
                    value={reviewForm.subject}
                    onChange={handleReviewChange}
                    className={`w-full rounded-xl border ${formErrors.subject ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white'} px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition`}
                  />
                  {formErrors.subject && <p className="text-red-500 text-xs mt-1 ml-1">{formErrors.subject}</p>}
                </div>
                <div>
                  <textarea
                    name="reviewText"
                    placeholder="Write your review in detail *"
                    rows="4"
                    value={reviewForm.reviewText}
                    onChange={handleReviewChange}
                    className={`w-full rounded-xl border ${formErrors.reviewText ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white'} px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition resize-none`}
                  />
                  {formErrors.reviewText && <p className="text-red-500 text-xs mt-1 ml-1">{formErrors.reviewText}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Rate this company *</label>
                  <StarRating rating={reviewForm.rating} onRatingChange={handleRatingChange} size="large" />
                  {formErrors.rating && <p className="text-red-500 text-xs mt-2">{formErrors.rating}</p>}
                </div>
                <button type="submit" className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-sm">
                  Submit Review
                </button>
              </form>
            </div>
          )}
          
          {/* Reviews List */}
          {reviewsLoading ? (
            <Loader />
          ) : reviews.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                <FaStar className="text-2xl text-slate-300" />
              </div>
              <p className="text-slate-500 text-lg">No reviews yet</p>
              <p className="text-slate-400 text-sm mt-1">Be the first to review this company!</p>
            </div>
          ) : (
            <div className="space-y-5">
              {reviews.map((review) => (
                <ReviewCard key={review._id} review={review} onLike={handleLike} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyDetailPage;