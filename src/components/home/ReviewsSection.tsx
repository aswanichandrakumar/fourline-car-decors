import { ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { ReviewsIntegrationPayload } from "@/lib/types";

interface ReviewsSectionProps {
  reviewsData: ReviewsIntegrationPayload;
}

export function ReviewsSection({ reviewsData }: ReviewsSectionProps) {
  const hasAuthenticReviews =
    reviewsData.liveReviews.length > 0 || reviewsData.verifiedReviews.length > 0;

  return (
    <section
      id="reviews"
      className="relative bg-[#030509] py-20 sm:py-28 border-t border-[#C4CCD6]/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#1769FF]/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-sm border border-[#C4CCD6]/18 bg-[#080D17] p-8 sm:p-10">
            {/* Verified Rating Summary */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#1769FF]" />
                <span className="font-mono-spec text-[11px] tracking-[0.24em] uppercase text-[#8FCBFF]">
                  Customer Trust
                </span>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl sm:text-6xl font-semibold text-white">
                  {reviewsData.rating.toFixed(1)}
                </span>
                <span className="font-display text-2xl text-[#8994A5]">/ 5</span>
              </div>

              <div className="flex items-center gap-1.5" aria-label={`Rated ${reviewsData.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.round(reviewsData.rating)
                        ? "fill-[#8FCBFF] text-[#8FCBFF]"
                        : "text-[#8994A5]/40"
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-[#C4CCD6]">
                Based on{" "}
                <span className="font-semibold text-white">
                  {reviewsData.reviewCount} Google Reviews
                </span>{" "}
                <span className="text-[#8994A5]">
                  ({reviewsData.dataSource === "live_google_places"
                    ? "Live Google Places Sync"
                    : "Verified Supplied Listing Data"})
                </span>
              </p>

              <p className="text-xs leading-relaxed text-[#8994A5]">
                {reviewsData.integrationNote}
              </p>
            </div>

            {/* Action & Provenance Panel */}
            <div className="lg:col-span-7 space-y-5 border-t lg:border-t-0 lg:border-l border-[#C4CCD6]/15 pt-6 lg:pt-0 lg:pl-10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white uppercase">
                Authentic Feedback Only
              </h2>
              <p className="text-sm leading-relaxed text-[#C4CCD6]/85">
                4 LINE CAR DECORS never fabricates testimonials. Live individual customer reviews
                automatically stream from our Google Places listing when API sync is connected,
                or can be inspected directly on Google Maps below.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={reviewsData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#1769FF] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white shadow-[0_0_26px_rgba(23,105,255,0.45)] hover:bg-[#1769FF]/90"
                >
                  <span>View Google Reviews</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="inline-flex items-center gap-2 rounded-sm border border-[#C4CCD6]/20 bg-[#030509] px-4 py-3 text-[11px] font-mono-spec uppercase tracking-wider text-[#C4CCD6]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8FCBFF]" />
                  <span>
                    {reviewsData.dataSource === "live_google_places"
                      ? "Live Places API Active"
                      : "Verified Listing Baseline"}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Render authentic Google Places reviews & owner-verified reviews if present */}
        {hasAuthenticReviews && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviewsData.liveReviews.map((rev, idx) => (
              <article
                key={`gp-${idx}`}
                className="studio-card rounded-sm p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < rev.rating ? "fill-[#8FCBFF] text-[#8FCBFF]" : "text-[#8994A5]/30"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono-spec text-[10px] uppercase tracking-wider text-[#8FCBFF]">
                      Google Places
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#C4CCD6]">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-[#C4CCD6]/10 flex items-center justify-between text-xs">
                  <span className="font-medium text-white">{rev.authorName}</span>
                  <span className="text-[#8994A5]">{rev.relativeTimeDescription}</span>
                </div>
              </article>
            ))}

            {reviewsData.verifiedReviews.map((rev) => (
              <article
                key={`db-${rev.id}`}
                className="studio-card rounded-sm p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < rev.rating ? "fill-[#8FCBFF] text-[#8FCBFF]" : "text-[#8994A5]/30"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono-spec text-[10px] uppercase tracking-wider text-[#8FCBFF]">
                      {rev.source_name}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#C4CCD6]">
                    &ldquo;{rev.review_text}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-[#C4CCD6]/10 flex items-center justify-between text-xs">
                  <span className="font-medium text-white">{rev.author_name}</span>
                  {rev.source_url ? (
                    <a
                      href={rev.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8FCBFF] hover:underline"
                    >
                      Verify Source
                    </a>
                  ) : (
                    <span className="text-[#8994A5]">{rev.review_date}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
