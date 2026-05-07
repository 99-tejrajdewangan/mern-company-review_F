import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating, size = 'medium', onRatingChange }) => {
  const stars = [];
  const starSize = size === 'small' ? 'text-sm' : size === 'large' ? 'text-2xl' : 'text-xl';
  
  const renderStar = (index) => {
    const starValue = index + 1;
    if (rating >= starValue) {
      return <FaStar className={`text-yellow-400 ${starSize}`} />;
    } else if (rating >= starValue - 0.5) {
      return <FaStarHalfAlt className={`text-yellow-400 ${starSize}`} />;
    } else {
      return <FaRegStar className={`text-yellow-400 ${starSize}`} />;
    }
  };
  
  for (let i = 0; i < 5; i++) {
    stars.push(
      <button
        key={i}
        type="button"
        onClick={() => onRatingChange && onRatingChange(i + 1)}
        className={onRatingChange ? 'cursor-pointer hover:scale-110 transition-transform' : ''}
      >
        {renderStar(i)}
      </button>
    );
  }
  
  return <div className="flex gap-1">{stars}</div>;
};

export default StarRating;