import React, { useState } from 'react';
import { Star, X, CheckCircle2, Sparkles, MessageSquare } from 'lucide-react';
import { CustomerReview } from '../types';

interface RatingReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: CustomerReview) => void;
}

const QUICK_TAGS = [
  '⚡ Fast Resolution',
  '🤖 Helpful Bot',
  '📦 Clear Tracking',
  '💬 Accurate Information',
  '👤 Polite Assistance',
];

export const RatingReviewModal: React.FC<RatingReviewModalProps> = ({
  isOpen,
  onClose,
  onSubmitReview,
}) => {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [description, setDescription] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const getRatingLabel = (val: number) => {
    switch (val) {
      case 1:
        return 'Poor • Needs Improvement';
      case 2:
        return 'Fair • Could Be Better';
      case 3:
        return 'Good • Satisfactory';
      case 4:
        return 'Very Good • Helpful';
      case 5:
        return 'Excellent • Fast & Smooth!';
      default:
        return 'Tap a star to rate';
    }
  };

  const activeStarValue = hoverRating || rating;

  const handleSubmit = () => {
    setIsSubmitted(true);
    onSubmitReview({
      rating,
      comment: description.trim() || undefined,
      tags: selectedTags.length > 0 ? selectedTags : undefined,
      createdAt: new Date().toISOString(),
    });

    setTimeout(() => {
      onClose();
      setIsSubmitted(false);
      setDescription('');
      setSelectedTags([]);
      setRating(5);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="rating-review-modal"
        className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-gray-100 text-center space-y-4 animate-in zoom-in-95 duration-200 relative overflow-hidden"
      >
        {/* Decorative Top Gradient Accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)]" />

        {isSubmitted ? (
          <div className="py-6 space-y-3 animate-in zoom-in-90 duration-300">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Thank You for Your Feedback!
            </h3>
            <p className="text-xs text-slate-500">
              Your {rating}-star rating helps us improve Cartup Self-Service.
            </p>
          </div>
        ) : (
          <>
            {/* Header with Close */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-left">
                <div className="w-7 h-7 rounded-xl bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-tight">
                    Service Experience Review
                  </h3>
                  <span className="text-[10px] text-slate-500">
                    How was your support today?
                  </span>
                </div>
              </div>
              <button
                id="btn-skip-review-x"
                onClick={onClose}
                className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                title="Skip & Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 5-Star Interactive Rating */}
            <div className="bg-slate-50/80 p-4 rounded-2xl border border-gray-100 space-y-2">
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = star <= activeStarValue;
                  return (
                    <button
                      key={star}
                      type="button"
                      id={`star-btn-${star}`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 text-slate-300 hover:scale-115 transition-transform cursor-pointer focus:outline-none"
                    >
                      <Star
                        className={`w-7 h-7 transition-colors ${
                          isFilled
                            ? 'text-amber-400 fill-amber-400 drop-shadow-xs'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Label */}
              <div className="text-xs font-bold text-[rgb(236,0,140)]">
                {getRatingLabel(activeStarValue)}
              </div>
            </div>

            {/* Quick Experience Tags */}
            <div className="text-left space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Highlights (Optional)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TAGS.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`text-[10px] px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[rgb(236,0,140)] text-white shadow-2xs'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Description / Comments */}
            <div className="text-left space-y-1">
              <label
                htmlFor="review-description"
                className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"
              >
                <MessageSquare className="w-3 h-3 text-slate-400" />
                Additional Feedback (Optional)
              </label>
              <textarea
                id="review-description"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell us what went well or what we can improve..."
                className="w-full text-xs p-2.5 bg-gray-50 focus:bg-white rounded-xl border border-gray-200 focus:border-[rgb(236,0,140)] outline-none resize-none transition-all placeholder:text-slate-400 text-slate-800"
              />
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                id="btn-skip-review"
                onClick={onClose}
                className="py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Skip & Close
              </button>
              <button
                id="btn-submit-review"
                onClick={handleSubmit}
                className="py-2.5 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] hover:opacity-95 text-white text-xs font-bold rounded-xl shadow-xs transition-opacity cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
