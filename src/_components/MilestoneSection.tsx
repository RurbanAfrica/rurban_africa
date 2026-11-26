import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  MILESTONES_DATA,
  AVAILABLE_YEARS,
  LATEST_IMPACT,
  type QuarterMilestone,
} from "@/data/MileStoneData.ts";
import MilestoneCard from "@/_components/MilestoneCard.tsx";
import {  ChevronRight } from "lucide-react";

const QUARTER_ORDER = ["q1", "q2", "q3", "q4"] as const;

/**
 * Main milestones section.
 *
 * Structure:
 *   [Year tabs]          — derived from MILESTONES_DATA keys (only years with data show)
 *   [Q1] [Q2] [Q3] [Q4] — only quarters present for the selected year
 *   ───────────────────
 *   [Quarter summary]    — full stats panel, swaps on quarter change
 *
 * Default: 2026 / Q2 (current quarter as of Jun 2026).
 * To add a future year, just add entries to MILESTONES_DATA — no UI changes needed.
 */
export default function MilestonesAccordion() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScroll, setCanScroll] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selection, setSelection] = useState<{
    year: number;
    quarter: QuarterMilestone["id"];
  }>({
    year: LATEST_IMPACT.year,
    quarter: LATEST_IMPACT.quarter,
  });

  const yearData = MILESTONES_DATA[selection.year] ?? {};

  const availableQuarters = QUARTER_ORDER.map((id) => yearData[id]).filter(
    (q): q is QuarterMilestone => q !== undefined,
  );

  //Design change .... might still use
  const activeQuarterData =
    yearData[selection.quarter] ?? availableQuarters[0] ?? null;
  const handleYearChange = (year: number) => {
    const firstQ = QUARTER_ORDER.find((id) => MILESTONES_DATA[year]?.[id]);
    if (firstQ) {
      setSelection({ year, quarter: firstQ });
    }
  };

  const handleQuarterChange = (quarter: QuarterMilestone["id"]) => {
    setSelection((prev) => ({ ...prev, quarter }));
  };

  // useEffect(() => {
  //   const container = ref.current;
  //   if (!container) return;
  //   const activeCard = container.querySelector<HTMLElement>('[data-active="true"]');
  //   activeCard?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  // }, [selection.quarter, selection.year]);

  useEffect(() => {
    const container = cardsRef.current;
    if (!container) return;

    const updateScroll = () => {
      const cards = Array.from(
        container.querySelectorAll<HTMLElement>("[data-milestone-card]")
      );

      if (!cards.length) return;

      const containerLeft = container.getBoundingClientRect().left;

      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        const distance = Math.abs(
          card.getBoundingClientRect().left - containerLeft
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
      setCanScroll(
        container.scrollWidth > container.clientWidth + 5
      );
    };

    updateScroll();

    container.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      container.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [availableQuarters.length, selection.year]);

  return (
    <section
      ref={ref}
      className="px-6 md:px-10 py-14"
      style={{
        background:
          "linear-gradient(160deg, #064e3b 0%, #052e20 55%, #021a0e 100%)",
      }}
    >

      {/* Milestone cards */}

      <div className="max-w-5xl mx-auto">

        <div
          ref={cardsRef}
          className={[
            // Mobile horizontal scrolling
            "flex gap-3 overflow-x-auto snap-x snap-mandatory",
            "pb-3 -mx-6 px-6",
            "[&::-webkit-scrollbar]:hidden",

            // Desktop: preserve original layout
            "md:mx-0 md:px-0 md:overflow-visible",
            "md:snap-none md:grid md:grid-cols-2 md:gap-4",
          ].join(" ")}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {availableQuarters.map((quarter, i) => (
            <div
              key={quarter.id}
              data-milestone-card
              className="snap-start shrink-0 md:shrink"
            >
              <MilestoneCard
                quarter={quarter}
                isActive={selection.quarter === quarter.id}
                index={i}
                onClick={() => handleQuarterChange(quarter.id)}
              />
            </div>
          ))}
        </div>

        {/* Mobile scroll indicator */}
        {canScroll && (
          <div className="md:hidden flex flex-col items-center gap-3 pt-3">

            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{
                duration: 1.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-2 text-emerald-100/60"
            >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
          Swipe to explore
        </span>
              <ChevronRight size={15} className="text-amber-400" />
            </motion.div>

            {/* Scroll progress */}
            <div className="flex items-center gap-2">
              {availableQuarters.map((quarter, i) => (
                <button
                  key={quarter.id}
                  type="button"
                  aria-label={`View ${quarter.id}`}
                  onClick={() => {
                    const card = cardsRef.current?.querySelectorAll(
                      "[data-milestone-card]"
                    )[i];

                    card?.scrollIntoView({
                      behavior: "smooth",
                      inline: "start",
                      block: "nearest",
                    });
                  }}
                  className="p-1"
                >
                  <motion.span
                    animate={{
                      width: activeIndex === i ? 22 : 6,
                      opacity: activeIndex === i ? 1 : 0.35,
                    }}
                    transition={{ duration: 0.3 }}
                    className={`block h-1.5 rounded-full ${
                      activeIndex === i
                        ? "bg-amber-400"
                        : "bg-emerald-200"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/*  /!* ── Quarter summary — pushes down below the cards ── *!/*/}
        {/*  /!*<QuarterMilestoneSection quarter={activeQuarterData} />*!/*/}
      </div>
    </section>
  );
}
