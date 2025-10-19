import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './ReviewForm.css';

const ReviewForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    rating: 0,
    title: '',
    comment: '',
    hoverRating: 0
  });
  const { submitLoading } = useSelector(state => state.reviews);

  const handleRatingClick = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const handleRatingHover = (rating) => {
    setFormData(prev => ({ ...prev, hoverRating: rating }));
  };

  const handleRatingLeave = () => {
    setFormData(prev => ({ ...prev, hoverRating: 0 }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.rating > 0 && formData.title && formData.comment) {
      onSubmit(formData);
    }
  };

  const displayRating = formData.hoverRating || formData.rating;

  return (
    <div className="review-form">
      <h3>Write a Review</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Overall Rating *</label>
          <div 
            className="rating-selector"
            onMouseLeave={handleRatingLeave}
          >
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                className={`star-btn ${star <= displayRating ? 'active' : ''}`}
                onClick={() => handleRatingClick(star)}
                onMouseEnter={() => handleRatingHover(star)}
              >
                ★
              </button>
            ))}
            <span className="rating-text">
              {displayRating === 0 ? 'Select rating' : `${displayRating} out of 5`}
            </span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="review-title">Review Title *</label>
          <input
            type="text"
            id="review-title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Summarize your experience"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="review-comment">Your Review *</label>
          <textarea
            id="review-comment"
            value={formData.comment}
            onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
            placeholder="Share details of your experience with this product"
            rows="5"
            required
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="cancel-btn"
            disabled={submitLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="submit-btn"
            disabled={submitLoading || !formData.rating || !formData.title || !formData.comment}
          >
            {submitLoading ? 'Submitting...' : 'Submit Review'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;