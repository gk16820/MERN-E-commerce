import { StarIcon } from "lucide-react";
import Button from "react-bootstrap/Button";

function StarRatingComponent({ rating, handleRatingChange }) {
  console.log(rating, "rating");

  return [1, 2, 3, 4, 5].map((star) => (
    <Button
      key={star}
      className={`p-2 rounded-circle ${
        star <= rating
          ? "text-warning"
          : "text-dark"
      }`}
      variant="outline-secondary"
      size="sm"
      onClick={handleRatingChange ? () => handleRatingChange(star) : null}
      style={{
        transition: 'all 0.2s',
        backgroundColor: star <= rating ? '#ffc107' : 'transparent'
      }}
    >
      <StarIcon
        className={`${
          star <= rating ? "text-white" : "text-dark"
        }`}
        size={24}
        fill={star <= rating ? "white" : "black"}
      />
    </Button>
  ));
}

export default StarRatingComponent;
