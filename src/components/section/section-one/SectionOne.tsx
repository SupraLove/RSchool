"use client";

import Image from "next/image";
import SignUpForm from "./SignUpForm";
import { Award, BookOpen, Star, Users } from "lucide-react";

export function SectionOne() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50">
        <div className="absolute top-20 left-10 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Star className="w-5 h-5 text-yellow-500" />
          <span className="text-sm font-semibold text-gray-700">
            Лучшая онлайн школа 2024
          </span>
        </div>

        <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
          <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Индивидуальные
          </span>
          <br />
          <span className="text-gray-900">онлайн-занятия с репетитором</span>
        </h1>

        <p className="text-xl text-gray-600 leading-relaxed">
          Для учеников 5-11 классов. Когда всё внимание — только вам!
        </p>

        {/* Features */}
        <div className="space-y-4">
          {[
            "🤍 Приведи друга - получи бесплатное индивидуальное занятие",
            "🤍 Стоимость занятий закрепляется на весь учебный год",
          ].map((text, i) => (
            <div
              key={i}
              className="flex items-center space-x-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <span className="text-lg">{text}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: Users, value: "347+", label: "Учеников" },
            { icon: BookOpen, value: "11", label: "Предметов" },
            { icon: Award, value: "5★", label: "Рейтинг" },
          ].map((stat, i) => (
            <div
              key={i}
              className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-2 text-violet-600" />
              <div className="text-2xl font-bold text-gray-900">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div
        className="
          relative 
          w-[480px] min-h-[480px] 
          bg-background text-black p-6 
          rounded-xl shadow-around 
          sm:w-[90%] sm:min-h-[400px] sm:order-2 sm:mt-10
          md:w-[90%] md:min-h-[400px] md:order-2 md:mt-10
        "
      >
        <Image
          src="/3d-rocket2.png"
          alt="rocket"
          width={245}
          height={245}
          className="
            absolute -left-36 -top-19
            md:-left-22 md:-top-10 md:w-40 md:h-40
            sm:-left-10 sm:-top-8 sm:w-28 sm:h-28
            pointer-events-none select-none
          "
        />
        <SignUpForm />
      </div>
    </section>
  );
}
