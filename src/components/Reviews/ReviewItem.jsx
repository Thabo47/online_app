import React from 'react';
import './ReviewItem.css';

const ReviewItem = ({ review }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="review-item">
      <div className="review-header">
        <div className="reviewer-info">
          <img 
            src={review.userAvatar} 
            alt={review.userName}
            className="reviewer-avatar"
          />
          <div className="reviewer-details">
            <h4 className="reviewer-name">{review.userName}</h4>
            <div className="review-meta">
              <span className="review-date">{formatDate(review.createdAt)}</span>
              {review.verified && (
                <span className="verified-badge">✓ Verified Purchase</span>
              )}
            </div>
          </div>
        </div>
        <div className="review-rating">
          <div className="rating-stars">
            {'★'.repeat(review.rating)}
            {'☆'.repeat(5 - review.rating)}
          </div>
        </div>
      </div>

      <div className="review-content">
        <h5 className="review-title">{review.title}</h5>
        <p className="review-comment">{review.comment}</p>
      </div>

      <div className="review-actions">
        <button className="helpful-btn">Helpful ({Math.floor(Math.random() * 10)})</button>
        <button className="report-btn">Report</button>
      </div>
    </div>
  );
};

export default ReviewItem;