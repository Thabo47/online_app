import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProductReviews, submitProductReview } from '../../store/slices/reviewSlice';
import ReviewList from './ReviewList';
import ReviewForm from './ReviewForm';
import ReviewSummary from './ReviewSummary';
import './ReviewSection.css';

const ReviewSection = ({ productId }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { productReviews, loading, error } = useSelector(state => state.reviews);
  
  const reviews = productReviews[productId] || [];

  useEffect(() => {
    dispatch(fetchProductReviews(productId));
  }, [dispatch, productId]);

  const handleSubmitReview = (reviewData) => {
    dispatch(submitProductReview({
      ...reviewData,
      productId,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar
    })).then(() => {
      setShowReviewForm(false);
    });
  };

  // Calculate average rating
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  // Calculate rating distribution
  const ratingDistribution = [0, 0, 0, 0, 0];
  reviews.forEach(review => {
    ratingDistribution[5 - review.rating]++;
  });

  return (
    <div className="review-section">
      <div className="review-header">
        <h2>Customer Reviews</h2>
        <div className="review-stats">
          <div className="average-rating">
            <span className="rating-number">{averageRating.toFixed(1)}</span>
            <div className="rating-stars">
              {'★'.repeat(Math.floor(averageRating))}
              {'☆'.repeat(5 - Math.floor(averageRating))}
            </div>
            <span className="review-count">({reviews.length} reviews)</span>
          </div>
        </div>
      </div>

      <ReviewSummary 
        averageRating={averageRating}
        totalReviews={reviews.length}
        ratingDistribution={ratingDistribution}
      />

      {user && !showReviewForm && (
        <button 
          className="write-review-btn"
          onClick={() => setShowReviewForm(true)}
        >
          Write a Review
        </button>
      )}

      {showReviewForm && (
        <ReviewForm 
          onSubmit={handleSubmitReview}
          onCancel={() => setShowReviewForm(false)}
        />
      )}

      {loading ? (
        <div className="loading">Loading reviews...</div>
      ) : error ? (
        <div className="error">Error loading reviews: {error}</div>
      ) : (
        <ReviewList reviews={reviews} />
      )}

      {reviews.length === 0 && !loading && (
        <div className="no-reviews">
          <p>No reviews yet. Be the first to review this product!</p>
          {user && !showReviewForm && (
            <button 
              className="write-review-btn primary"
              onClick={() => setShowReviewForm(true)}
            >
              Write the First Review
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ReviewSection;