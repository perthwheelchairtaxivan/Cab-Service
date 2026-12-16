import { Star } from "lucide-react";

interface GoogleReview {
  author: string;
  date: string;
  text: string;
}

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: "Blake Anthony",
    date: "December 2026",
    text: "The service is very good, prompt and professional driver. Jawad was also a very nice guy and looks after you really well. I would recommend this company to anyone.",
  },
  {
    author: "Cynthia Jepkemoi",
    date: "December 2026",
    text: "Exceptional service from Jawad! He is very friendly, professional, patient and accommodating. As a support worker, I truly appreciate his kindness, understanding and the care he shows towards his passengers. He makes wheelchair transportation a comfortable and stress-free experience. Thank you, Jawad, for going above and beyond. I highly recommend his services to anyone looking for reliable and compassionate wheelchair-accessible transport.",
  },
  {
    author: "Julie-Anne Hatch",
    date: "December 2026",
    text: "Absolutely fantastic service! He is always incredibly friendly, kind, patient and genuinely helpful. He goes above and beyond to ensure every journey is safe, comfortable and stress-free. His understanding, positive attitude and willingness to help make such a difference when travelling in a wheelchair. A truly wonderful human being who deserves recognition for the outstanding service he provides. Five stars aren’t nearly enough! ⭐⭐⭐⭐⭐",
  },
  {
    author: "Jess Maczkowiack",
    date: "December 2026",
    text: "I am pleased to provide this reference for this company (PerthWheelchairtaxivan.com), whose wheelchair taxi services i have relied on for over 2 years. Throughout this timeThe, the y have consistently demonstrated a high level of professionalism, care.and dependability. Every trip is handled with kindness. Friendliness and genuine politeness. They make passengers feel comfortable. Respected and safe from pick up to drop off. Offering thoughtful assistance without ever feeling rushed. I highly recommend the company. Anyone looking for a reliable. Courteous a F compassionate wheelchair ya I service.",
  },
  {
    author: "Marion",
    date: "December 2026",
    text: "Recommended wheelchair taxi service and driver. Prompt, kind caring and efficient. You're in safe hands getting onboarded and off. Easy to arrange and contact. Thanks to Jovard and his team. Give him a go.",
  },
];

const REVIEW_COUNT = GOOGLE_REVIEWS.length;

/**
 * Displays verified Google customer reviews without Review/AggregateRating JSON-LD.
 */
export default function CustomerReviews() {
  return (
    <section
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
      aria-label="What our customers say"
    >
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 sm:mb-3 block">
          {REVIEW_COUNT} reviews on Google
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
          What our customers say
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {GOOGLE_REVIEWS.map((review) => (
          <article
            key={review.author}
            className="bg-zinc-900 border-2 border-zinc-800 p-6 rounded-2xl flex flex-col justify-between hover:border-amber-400/50 transition-colors"
          >
            <div>
              <div
                role="img"
                aria-label="5 out of 5 stars"
                className="flex items-center gap-1 mb-3"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" aria-hidden="true" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-normal">
                {review.text}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-zinc-800">
              <p className="text-sm font-bold text-white">{review.author}</p>
              <p className="text-xs text-zinc-400 mt-0.5">{review.date}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
