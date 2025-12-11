"use client";

import { useState } from "react";
import { reviews } from "./data.reviews";
import ReviewCard from "./ReviewCard";
import SignUpModal from "./SignUpModal";

export default function ReviewsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Отзывы наших <span className="text-primary">учеников</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Реальные истории успеха от студентов, которые достигли своих целей
              вместе с нами
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <p className="text-4xl font-bold text-primary mb-2">
                {reviews.length}+
              </p>
              <p className="text-gray-600">Довольных учеников</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <p className="text-4xl font-bold text-primary mb-2">4.9</p>
              <p className="text-gray-600">Средняя оценка</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <p className="text-4xl font-bold text-primary mb-2">95%</p>
              <p className="text-gray-600">Успешная сдача ОГЭ/ЕГЭ</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className="mt-16 text-center bg-primary rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Хотите стать следующим успешным учеником?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Запишитесь на бесплатное пробное занятие прямо сейчас
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Записаться на пробный урок
            </button>
          </div>
        </div>
      </div>

      <SignUpModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
}
