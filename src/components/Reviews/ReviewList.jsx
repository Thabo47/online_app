import React from 'react';
import ReviewItem from './ReviewItem';
import './ReviewList.css';

const ReviewList = ({ reviews }) => {
  // Sort reviews by date (newest first)
  const sortedReviews = [...reviews].sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className="review-list">
      <h3>All Reviews ({reviews.length})</h3>
      <div className="reviews-container">
        {sortedReviews.map(review => (
          <ReviewItem key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
};

export default ReviewList;