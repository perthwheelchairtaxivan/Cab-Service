"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

interface GoogleReview {
  author: string;
  text: string;
}

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: "Blake Anthony",
    text: "The service is very good, prompt and professional driver. Jawad was also a very nice guy and looks after you really well. I would recommend this company to anyone.",
  },
  {
    author: "Cynthia Jepkemoi",
    text: "Exceptional service from Jawad! He is very friendly, professional, patient and accommodating. As a support worker, I truly appreciate his kindness, understanding and the care he shows towards his passengers. He makes wheelchair transportation a comfortable and stress-free experience. Thank you, Jawad, for going above and beyond. I highly recommend his services to anyone looking for reliable and compassionate wheelchair-accessible transport.",
  },
  {
    author: "Julie-Anne Hatch",
    text: "Absolutely fantastic service! He is always incredibly friendly, kind, patient and genuinely helpful. He goes above and beyond to ensure every journey is safe, comfortable and stress-free. His understanding, positive attitude and willingness to help make such a difference when travelling in a wheelchair. A truly wonderful human being who deserves recognition for the outstanding service he provides. Five stars aren’t nearly enough! ⭐⭐⭐⭐⭐",
  },
  {
    author: "Jess Maczkowiack",
    text: "I am pleased to provide this reference for this company (PerthWheelchairtaxivan.com), whose wheelchair taxi services i have relied on for over 2 years. Throughout this timeThe, the y have consistently demonstrated a high level of professionalism, care.and dependability. Every trip is handled with kindness. Friendliness and genuine politeness. They make passengers feel comfortable. Respected and safe from pick up to drop off. Offering thoughtful assistance without ever feeling rushed. I highly recommend the company. Anyone looking for a reliable. Courteous a F compassionate wheelchair ya I service.",
  },
  {
    author: "Marion",
    text: "Recommended wheelchair taxi service and driver. Prompt, kind caring and efficient. You're in safe hands getting onboarded and off. Easy to arrange and contact. Thanks to Jovard and his team. Give him a go.",
  },
];

/**
 * Displays verified Google customer reviews in a 3-card horizontal reel carousel.
 */
export default function CustomerReviews() {
  const [activeIndex, setActiveIndex] = useState(1);
  const total = GOOGLE_REVIEWS.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getRelativeOffset = (index: number) => {
    let diff = (index - activeIndex + total) % total;
    if (diff > total / 2) diff -= total;
    return diff;
  };

  return (
    <section
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full overflow-hidden"
      aria-label="What our customers say"
    >
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
          What our customers say
        </h2>
      </div>

      {/* Movie-Reel 3-Card Stage */}
      <div className="relative">
        <div className="relative min-h-[340px] sm:min-h-[360px] flex items-center justify-center">
          {GOOGLE_REVIEWS.map((review, index) => {
            const offset = getRelativeOffset(index);
            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isVisible = isCenter || isLeft || isRight;

            let positionClasses =
              "opacity-0 scale-75 pointer-events-none translate-x-0 z-0";
            if (isCenter) {
              positionClasses =
                "opacity-100 scale-100 md:scale-105 translate-x-0 z-20 border-amber-400/70 bg-zinc-900 shadow-[0_20px_50px_rgba(0,0,0,0.75)]";
            } else if (isLeft) {
              positionClasses =
                "opacity-0 md:opacity-60 scale-90 -translate-x-[105%] lg:-translate-x-[82%] z-10 border-zinc-800 bg-zinc-950 pointer-events-none md:pointer-events-auto cursor-pointer hover:opacity-80";
            } else if (isRight) {
              positionClasses =
                "opacity-0 md:opacity-60 scale-90 translate-x-[105%] lg:translate-x-[82%] z-10 border-zinc-800 bg-zinc-950 pointer-events-none md:pointer-events-auto cursor-pointer hover:opacity-80";
            }

            return (
              <article
                key={review.author}
                aria-hidden={!isVisible}
                onClick={
                  isLeft ? prev : isRight ? next : undefined
                }
                className={`w-full max-w-[380px] sm:max-w-[420px] border-2 p-6 rounded-2xl flex flex-col justify-between transition-all duration-500 ease-out ${
                  isCenter ? "relative" : "absolute top-1/2 -translate-y-1/2"
                } ${positionClasses}`}
              >
                <div>
                  <div
                    role="img"
                    aria-label="5 out of 5 stars"
                    className="flex items-center gap-1 mb-3"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-amber-400 fill-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-normal">
                    {review.text}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-zinc-800">
                  <p className="text-sm font-bold text-white">{review.author}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Reel Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="w-11 h-11 rounded-full bg-zinc-900 border-2 border-zinc-700 hover:border-amber-400 hover:text-amber-400 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a review">
            {GOOGLE_REVIEWS.map((review, index) => (
              <button
                key={review.author}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show review by ${review.author}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  index === activeIndex
                    ? "w-7 bg-amber-400"
                    : "w-2.5 bg-zinc-700 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="w-11 h-11 rounded-full bg-zinc-900 border-2 border-zinc-700 hover:border-amber-400 hover:text-amber-400 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
