import { FaUser, FaThumbsUp, FaShare, FaCalendarAlt, FaQuoteLeft } from 'react-icons/fa';
import { format } from 'date-fns';
import StarRating from './StarRating';
import toast from 'react-hot-toast';

const ReviewCard = ({ review, onLike }) => {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: review.subject,
          text: review.reviewText,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(`${review.subject}\n${review.reviewText}\nRating: ${review.rating}/5`);
      toast.success('Review copied to clipboard!');
    }
  };
  
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-all duration-200 group">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center shadow-sm">
            <FaUser className="text-indigo-600 text-sm" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800">{review.fullName}</h4>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
              <FaCalendarAlt className="text-[10px]" />
              <span>{format(new Date(review.createdAt), 'MMM dd, yyyy')}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full self-start">
          <StarRating rating={review.rating} size="small" />
          <span className="text-xs font-medium text-slate-600">{review.rating}.0</span>
        </div>
      </div>
      
      <div className="pl-1">
        <div className="flex items-start gap-2">
          <FaQuoteLeft className="text-indigo-200 text-sm mt-1 flex-shrink-0" />
          <h5 className="text-md font-semibold text-slate-700">{review.subject}</h5>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed mt-2 ml-5">{review.reviewText}</p>
      </div>
      
      <div className="flex gap-5 mt-5 pt-3 border-t border-slate-100 ml-1">
        <button
          onClick={() => onLike(review._id)}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-sm group/like"
        >
          <FaThumbsUp className="group-hover/like:scale-110 transition-transform" />
          <span className="font-medium">{review.likes || 0} likes</span>
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-sm"
        >
          <FaShare className="text-sm" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;