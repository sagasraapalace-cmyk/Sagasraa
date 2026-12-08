import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { GoldGlobeClient } from "@/components/public/GoldGlobeClient";
import type { SectionContent } from "@/types/cms";

interface DualEnquiryCtaSectionProps {
  content: SectionContent;
  totalGuestRooms: number;
}

export function DualEnquiryCtaSection({
  content,
  totalGuestRooms,
}: DualEnquiryCtaSectionProps) {
  return (
    <section className="section-padding border-t border-stone-300/50 bg-[#F9F6F0]">
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <Reveal className="max-w-2xl space-y-4 lg:col-span-7">
            <p className="eyebrow-luxury">Reservations &amp; Events</p>
            <h2
              className="font-display font-light leading-[1.06] tracking-[-0.02em] text-[#181615]"
              style={{ fontSize: "var(--h1)" }}
            >
              {content.heading ?? "Plan your stay or celebration"}
            </h2>
            {content.subheading && (
              <p className="prose-measure font-sans text-[18px] leading-[1.72] text-[#595247]">
                {content.subheading}
              </p>
            )}
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-5">
            <GoldGlobeClient />
          </Reveal>
        </div>

        <div className="grid grid-cols-1 divide-y divide-stone-300/60 border-y border-stone-300/60 md:grid-cols-2 md:divide-x md:divide-y-0">
          {/* 01 / STAY */}
          <Reveal>
            <div className="flex h-full flex-col justify-between space-y-8 py-12 md:pr-12 lg:pr-16">
              <div className="space-y-4">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-[#A68232]">
                  01 / Stay
                </p>
                <h3 className="font-display text-3xl font-light tracking-[-0.02em] text-[#181615] md:text-4xl">
                  Room reservation enquiry
                </h3>
                <p className="prose-measure font-sans text-[16px] leading-[1.72] text-[#595247]">
                  Enquire for 1 to {totalGuestRooms} guest rooms with your check-in and
                  check-out dates. Your details open cleanly in WhatsApp so our team can
                  confirm current availability and applicable rates.
                </p>
              </div>
              <div>
                <Link
                  href={content.primaryCtaHref ?? "/rooms#enquiry"}
                  className="btn-luxury group"
                >
                  <span>{content.primaryCtaLabel ?? "Check room availability"}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.15}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* 02 / CELEBRATE */}
          <Reveal delayMs={120}>
            <div className="flex h-full flex-col justify-between space-y-8 py-12 md:pl-12 lg:pl-16">
              <div className="space-y-4">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-[#A68232]">
                  02 / Celebrate
                </p>
                <h3 className="font-display text-3xl font-light tracking-[-0.02em] text-[#181615] md:text-4xl">
                  Banquet hall event enquiry
                </h3>
                <p className="prose-measure font-sans text-[16px] leading-[1.72] text-[#595247]">
                  Share your occasion, preferred date, and estimated guest count to receive
                  availability, hall details, and next steps directly from the Sagasraa team.
                </p>
              </div>
              <div>
                <Link
                  href={content.secondaryCtaHref ?? "/banquet#enquiry"}
                  className="btn-luxury group"
                >
                  <span>{content.secondaryCtaLabel ?? "Enquire about an event"}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.15}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
