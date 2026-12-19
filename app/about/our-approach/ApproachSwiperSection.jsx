"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import FadeUp from "@/components/FadeUp";

const approachCards = [
  {
    icon: "query_stats",
    title: "Strategic Financial Assessment",
    description:
      "Evaluate the company's capital structure, collateral, financing requirements and strategic objectives.",
  },
  {
    icon: "account_balance",
    title: "Institutional Capital Access",
    description:
      "Identify appropriate institutional lenders and private credit funding sources aligned with the company's financing requirements.",
  },
  {
    icon: "architecture",
    title: "Transaction Structuring",
    description:
      "Facilitate financing structures aligned with corporate objectives, collateral profiles and lender requirements.",
  },
  {
    icon: "verified",
    title: "Transaction Execution",
    description:
      "Coordinate lender engagement, due diligence, negotiations and closing.",
  },
];

export default function ApproachSwiperSection() {
  const [swiper, setSwiper] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  return (
    <section className="bg-bg-alt 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4 overflow-hidden">
      <div className="mx-auto max-w-[1600px]">
        <FadeUp className="flex items-end justify-between gap-4 mb-10">
          <h2 className="text-secondary 2xl:text-[36px] lg:text-[28px] md:text-[24px] text-[22px] font-bold leading-tight max-w-xl">
            Our Approach
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => swiper?.slidePrev()}
              disabled={isBeginning}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-secondary/20 bg-white text-secondary hover:bg-secondary hover:text-white hover:border-secondary transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                chevron_left
              </span>
            </button>
            <button
              onClick={() => swiper?.slideNext()}
              disabled={isEnd}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-secondary/20 bg-white text-secondary hover:bg-secondary hover:text-white hover:border-secondary transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                chevron_right
              </span>
            </button>
          </div>
        </FadeUp>

        <FadeUp delay={80}>
          <div className="overflow-hidden pb-3 -mb-3">
            <Swiper
              onSwiper={setSwiper}
              onSlideChange={(s) => {
                setIsBeginning(s.isBeginning);
                setIsEnd(s.isEnd);
              }}
              spaceBetween={20}
              slidesPerView={1.1}
              breakpoints={{
                480: { slidesPerView: 1.3, spaceBetween: 16 },
                640: { slidesPerView: 1.8, spaceBetween: 20 },
                900: { slidesPerView: 2.4, spaceBetween: 20 },
                1200: { slidesPerView: 4, spaceBetween: 24 },
              }}
              style={{ paddingBottom: "8px" }}
              className="[&_.swiper-wrapper]:items-stretch"
            >
              {approachCards.map((card, i) => (
                <SwiperSlide key={card.title} className="!h-auto">
                  <div className="group flex flex-col bg-white border border-border-light rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full p-8 gap-4">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-white shrink-0"
                      style={{ background: "linear-gradient(135deg, #11375F, #0DA2E7)" }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: 26 }}>
                        {card.icon}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-primary/60 uppercase tracking-widest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="lg:text-[17px] md:text-base text-[15px] font-bold text-secondary leading-snug group-hover:text-primary transition-colors duration-200">
                      {card.title}
                    </h3>
                    <p className="text-body-gray md:text-[14px] text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
