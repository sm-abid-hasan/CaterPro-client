"use client";
import { Star, Quote } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { Avatar } from "@/components/layout/Navbar";

// Shows real customer reviews. If there are none yet, the section is hidden.
export default function Testimonials() {
  const { data } = useApi("/reviews/public?limit=6");
  if (!data?.length) return null;

  return (
    <section className="section bg-white">
      <div className="container-page">
        <h2 className="section-title">What our customers say</h2>
        <p className="section-sub">Honest reviews from people who already enjoyed their events.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((review) => (
            <figure key={review._id} className="card flex h-full flex-col p-6">
              <Quote className="h-6 w-6 text-turmeric-400" />
              <div className="mt-3 flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-turmeric-400 text-turmeric-400" : "text-pine-200"}`} />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{review.comment}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <Avatar user={{ name: review.customerName, image: review.customerImage }} size="h-10 w-10" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{review.customerName}</p>
                  <p className="truncate text-xs text-ink-faint">{review.packageName}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
