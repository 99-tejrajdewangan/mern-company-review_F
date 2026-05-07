import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addCompany } from '../store/companySlice';
import { 
  FaBuilding, FaMapMarkerAlt, FaCalendarAlt, FaCity, 
  FaImage, FaFileAlt, FaArrowLeft, FaCheckCircle 
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const AddCompanyPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    foundedOn: '',
    city: '',
    logo: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // clear error for this field when user types
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      });
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Company name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.foundedOn) newErrors.foundedOn = 'Founded date is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.logo.trim()) newErrors.logo = 'Logo URL is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    return newErrors;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fill all required fields');
      return;
    }
    
    setIsSubmitting(true);
    const result = await dispatch(addCompany(formData));
    setIsSubmitting(false);
    
    if (!result.error) {
      toast.success('Company added successfully!');
      navigate('/');
    } else {
      toast.error(result.payload || 'Failed to add company');
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto pb-12">
      {/* Header with back button */}
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to companies</span>
        </button>
      </div>
      
      {/* Form Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-6 md:px-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <FaBuilding className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Add New Company</h1>
              <p className="text-indigo-100 text-sm mt-1">Fill in the details to create a company profile</p>
            </div>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
          <div className="space-y-5">
            {/* Company Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                <FaBuilding className="inline mr-2 text-indigo-500" /> Company Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full rounded-xl border ${
                  errors.name ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'
                } px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100`}
                placeholder="e.g., Acme Corporation"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
            </div>
            
            {/* Location & Founded On - 2 cols */}
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  <FaMapMarkerAlt className="inline mr-2 text-indigo-500" /> Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className={`w-full rounded-xl border ${
                    errors.location ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'
                  } px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100`}
                  placeholder="e.g., Downtown, Main Street"
                />
                {errors.location && <p className="text-red-500 text-xs mt-1 ml-1">{errors.location}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  <FaCalendarAlt className="inline mr-2 text-indigo-500" /> Founded On *
                </label>
                <input
                  type="date"
                  name="foundedOn"
                  value={formData.foundedOn}
                  onChange={handleChange}
                  className={`w-full rounded-xl border ${
                    errors.foundedOn ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'
                  } px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100`}
                />
                {errors.foundedOn && <p className="text-red-500 text-xs mt-1 ml-1">{errors.foundedOn}</p>}
              </div>
            </div>
            
            {/* City & Logo URL - 2 cols */}
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  <FaCity className="inline mr-2 text-indigo-500" /> City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={`w-full rounded-xl border ${
                    errors.city ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'
                  } px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100`}
                  placeholder="e.g., Indore, Mumbai, Bangalore"
                />
                {errors.city && <p className="text-red-500 text-xs mt-1 ml-1">{errors.city}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  <FaImage className="inline mr-2 text-indigo-500" /> Logo URL *
                </label>
                <input
                  type="url"
                  name="logo"
                  value={formData.logo}
                  onChange={handleChange}
                  className={`w-full rounded-xl border ${
                    errors.logo ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'
                  } px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100`}
                  placeholder="https://example.com/logo.png"
                />
                {errors.logo && <p className="text-red-500 text-xs mt-1 ml-1">{errors.logo}</p>}
              </div>
            </div>
            
            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                <FaFileAlt className="inline mr-2 text-indigo-500" /> Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className={`w-full rounded-xl border ${
                  errors.description ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'
                } px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 resize-none`}
                placeholder="Describe what the company does, its mission, services, etc."
              />
              {errors.description && <p className="text-red-500 text-xs mt-1 ml-1">{errors.description}</p>}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold py-3.5 px-6 shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>Adding...</>
              ) : (
                <>
                  <FaCheckCircle /> Add Company
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold py-3.5 px-6 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
      
      {/* Helpful tip */}
      <div className="mt-6 text-center text-xs text-slate-400">
        <p>All fields marked with * are required. Logo URL should be a valid image address.</p>
      </div>
    </div>
  );
};

export default AddCompanyPage;