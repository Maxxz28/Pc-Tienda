import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { RatingCount, RatingValue, StarsRow } from './RatingStars.styles';

const RatingStars = ({
  value = 0,
  count = 0,
  size = 14,
  showValue = true,
  showCount = true,
}) => {
  const rounded = Math.round(value * 2) / 2;

  return (
    <StarsRow
      title={count > 0 ? `${value.toFixed(1)} de 5 (${count} opiniones)` : 'Sin opiniones todavía'}
    >
      <span className="stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => {
          if (rounded >= star) return <FaStar key={star} size={size} />;
          if (rounded >= star - 0.5) return <FaStarHalfAlt key={star} size={size} />;
          return <FaRegStar key={star} size={size} />;
        })}
      </span>
      {showValue && count > 0 && <RatingValue>{value.toFixed(1)}</RatingValue>}
      {showCount && count > 0 && <RatingCount>({count})</RatingCount>}
    </StarsRow>
  );
};

export default RatingStars;
