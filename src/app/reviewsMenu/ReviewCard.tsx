import { Review } from "@/types/review";
import { Quote } from "lucide-react";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="absolute -top-3 -left-3 bg-primary text-white p-3 rounded-full shadow-lg">
        <Quote className="w-5 h-5" />
      </div>

      <p className="text-gray-700 leading-relaxed mb-4 pt-2">{review.text}</p>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <p className="font-semibold text-gray-900">{review.author}</p>
          <p className="text-sm text-gray-500">{review.date}</p>
        </div>
      </div>
    </div>
  );
}
