import React from 'react';
import './ReviewSummary.css';

const ReviewSummary = ({ averageRating, totalReviews, ratingDistribution }) => {
  const getPercentage = (count) => {
    return totalReviews > 0 ? (count / totalReviews) * 100 : 0;
  };

  return (
    <div className="review-summary">
      <div className="summary-grid">
        <div className="overall-rating">
          <div className="rating-circle">
            <span className="rating-value">{averageRating.toFixed(1)}</span>
            <span className="rating-out-of">/5</span>
          </div>
          <div className="rating-stars-large">
            {'★'.repeat(Math.floor(averageRating))}
            {'☆'.repeat(5 - Math.floor(averageRating))}
          </div>
          <p className="total-reviews">{totalReviews} reviews</p>
        </div>

        <div className="rating-breakdown">
          {[5, 4, 3, 2, 1].map(rating => (
            <div key={rating} className="rating-bar">
              <span className="rating-label">{rating}★</span>
              <div className="bar-container">
                <div 
                  className="bar-fill"
                  style={{ width: `${getPercentage(ratingDistribution[5 - rating])}%` }}
                />
              </div>
              <span className="rating-count">
                {ratingDistribution[5 - rating]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewSummary;