"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  School,
  Handshake,
  HeartHandshake,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "@/_components/PageHero.tsx";
import ImpactHeroImage from "@/_components/ImpactHeroImage.tsx";

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

/* ══════════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════════ */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
      text-[10px] font-black uppercase tracking-[0.28em]
      text-emerald-600 dark:text-emerald-400
      bg-emerald-50 dark:bg-emerald-900/30
      border border-emerald-200 dark:border-emerald-800/50 mb-5"
    >
      {children}
    </span>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white leading-tight mb-6"
      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
    >
      {children}
    </h2>
  );
}

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-zinc-600 dark:text-emerald-100/60 text-[15px] leading-[1.9] mb-4">
      {children}
    </p>
  );
}

function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-zinc-600 dark:text-emerald-100/60 text-[15px] leading-relaxed">
      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
      {children}
    </li>
  );
}

function Divider() {
  return <div className="h-px bg-zinc-100 dark:bg-emerald-900/25 my-12" />;
}

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Table({ children, className = "" }: TableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className={`group/table relative w-full overflow-hidden rounded-2xl
        border border-emerald-900/10 dark:border-emerald-500/15
        bg-white dark:bg-zinc-950
        shadow-[0_8px_35px_-15px_rgba(6,78,59,0.18)]
        dark:shadow-[0_8px_35px_-15px_rgba(0,0,0,0.5)]
        ${className}`}
    >
      {/* Top accent */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-950 via-emerald-500 to-amber-400" />

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          {children}
        </table>
      </div>

      {/* Bottom accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </motion.div>
  );
}

function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="relative bg-gradient-to-r from-[#064e3b] via-[#065f46] to-[#047857] text-white">
      {children}
    </thead>
  );
}

function TableBody({ children }: { children: React.ReactNode }) {
  return (
    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
      {children}
    </tbody>
  );
}

function TableRow({
  children,
  index = 0,
}: {
  children: React.ReactNode;
  index?: number;
}) {
  return (
    <motion.tr
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: "easeOut",
      }}
      whileHover={{
        backgroundColor: "rgba(16, 185, 129, 0.07)",
        transition: { duration: 0.2 },
      }}
      className="group/row relative cursor-default transition-colors"
    >
      {children}
    </motion.tr>
  );
}

function TableHeader({ children }: { children: React.ReactNode }) {
  return (
    <th
      className="relative px-6 py-5 text-[11px] font-extrabold
        uppercase tracking-[0.16em] text-emerald-50/90
        whitespace-nowrap first:pl-7
        transition-colors duration-300
        hover:bg-white/10"
    >
      {children}
      <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-amber-400 transition-all duration-300 hover:w-full" />
    </th>
  );
}

function TableCell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <td
      className={`relative px-6 py-5 text-[13px] leading-relaxed
        text-zinc-600 dark:text-zinc-300
        whitespace-nowrap first:pl-7
        transition-all duration-300
        group-hover/row:text-emerald-900
        dark:group-hover/row:text-emerald-200
        hover:bg-emerald-100/60
        dark:hover:bg-emerald-500/10
        hover:font-medium ${className}`}
    >
      <span className="relative z-10 inline-block transition-transform duration-300 group-hover/row:translate-x-0.5">
        {children}
      </span>
    </td>
  );
}

/* ══════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════ */
export default function Q22026() {
  return (
    <div
      className="bg-[#F9FBFA] dark:bg-[#041d14] min-h-screen transition-colors duration-700"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <PageHero
        tag="Impact Report"
        title="Q3 2026"
        accentWord="Impact Update"
        description="Bridging the Rural-Urban Divide: Inspiring Minds and Building Futures: July to September 2026."
        crumbs={[{ label: "Impact" }]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="/Q2_2026_IMPACT_UPDATE.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5
              bg-amber-400 hover:bg-amber-300 text-black
              px-6 py-3 rounded-full font-black text-sm
              transition-colors shadow-lg shadow-black/20 text-white"
          >
            <Download size={14} strokeWidth={3} />
            Download full PDF
            <span className="bg-emerald-900 text-white rounded-full p-1 group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight size={12} strokeWidth={3} />
            </span>
          </a>
          <span className="text-emerald-100/40 text-[11px] uppercase tracking-widest font-bold">
            September 2026
          </span>
        </div>
      </PageHero>

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-16 lg:py-24">
        <div className="grid lg:grid-cols-[1fr_300px] gap-14 items-start">
          {/* ── LEFT: Article body ── */}
          <article className="min-w-0 space-y-0">
            {/* INTRO */}
            <FadeIn>
              <SectionLabel>Executive Summary</SectionLabel>
              <SectionHeading>
                Third Quarter 2026 (JULY – SEPTEMBER)
              </SectionHeading>
              <Prose>
                In the third quarter of 2026, Rurban Africa advanced its mission
                of empowering rural and peri-urban communities through practical
                educational support and spiritual transformation. Two flagship
                activities defined the period and delivered measurable impact
                across the communities we serve:{" "}
              </Prose>

              <div className="space-y-4 mt-6">
                {[
                  {
                    letter: "1",
                    title: "School Uniform Provision",
                    body: `36 school pupils received complete uniforms, removing a critical barrier to attendance, dignity, and learning.`,
                  },
                  {
                    letter: "2",
                    title: "Launch of the Great Mission",
                    body: `The programme was successfully rolled out across 6 schools in 5 communities, leading many pupils and students to Christ and intentionally directing their hearts and sights toward Jesus for the fulfilment of their glorious and enviable destinies.`,
                  },
                ].map((school) => (
                  <div
                    key={school.letter}
                    className="flex gap-4 p-5 rounded-2xl
                      bg-white dark:bg-[#071f12]
                      border border-zinc-100 dark:border-emerald-900/25
                      shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    {/* Letter badge */}
                    <div className="w-9 h-9 rounded-xl bg-[#064e3b] flex items-center justify-center shrink-0 shadow-md shadow-emerald-900/20">
                      <span className="text-white font-black text-sm uppercase">
                        {school.letter}
                      </span>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <p className="text-[14px] font-black text-zinc-900 dark:text-white leading-snug">
                          {school.title}
                        </p>
                      </div>
                      <p className="text-zinc-500 dark:text-emerald-100/50 text-[13px] leading-relaxed">
                        {school.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Prose>
                These interventions reinforce Rurban Africa’s core commitment
                ensuring that no child’s dream is limited by location, while
                addressing both material needs and foundational spiritual
                formation in rural settings.{" "}
              </Prose>
            </FadeIn>
            <Divider />

            <FadeIn>
              <SectionLabel>Impact</SectionLabel>
              <SectionHeading>Key Impact Metrics</SectionHeading>

              <div className="my-8 group relative overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)] dark:bg-zinc-950 dark:border-emerald-900/30">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableHeader>Activities</TableHeader>
                      <TableHeader>Reach / Output</TableHeader>
                      <TableHeader>Primary Outcome</TableHeader>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    <TableRow index={0}>
                      <TableCell>
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                            <School size={17} />
                          </span>
                          <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                            School Uniforms
                          </span>
                        </span>
                      </TableCell>

                      <TableCell>
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
                          36 Pupils
                        </span>
                      </TableCell>

                      <TableCell>Improved Attendance & Dignity</TableCell>
                    </TableRow>

                    <TableRow index={1}>
                      <TableCell>
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                            <HeartHandshake size={17} />
                          </span>
                          <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                            Great Mission
                          </span>
                        </span>
                      </TableCell>

                      <TableCell>
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                          6 Schools · 5 Communities
                        </span>
                      </TableCell>

                      <TableCell>Many Students Led to Christ</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>

                {/* Bottom footer */}
                <div className="flex items-center justify-between gap-3 border-t border-emerald-900/10 bg-emerald-50/40 px-6 py-4 dark:bg-emerald-950/20">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-800/60 dark:text-emerald-300/60">
                    Making a measurable difference
                  </span>
                  <span className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Community Impact
                  </span>
                </div>
              </div>
            </FadeIn>

            <Divider />
            <FadeIn>
              <SectionLabel>Education Activity</SectionLabel>
              <SectionHeading>
                Activity Spotlight: School Uniform Provision
              </SectionHeading>
              <Prose>
                Many rural families struggle to afford basic school uniforms.
                The absence of a proper uniform frequently leads to absenteeism,
                stigma, and interrupted education. In Q3, the Foundation
                supplied complete uniforms to 36 school pupils.
              </Prose>
              <h3
                className="text-lg font-black text-zinc-900 dark:text-white mb-4 mt-8"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Impact Highlights
              </h3>
              <ul className="space-y-3 mb-6 pl-1">
                {[
                  "Immediate improvement in school attendance and self-esteem among recipients.",
                  "Removal of a practical barrier that often keeps children out of class.",
                  "Tangible expression of care that strengthens the Foundation’s relationship with schools and communities.",
                ].map((item, i) => (
                  <BulletItem key={i}>{item}</BulletItem>
                ))}
              </ul>
              <Prose>
                This activity aligns directly with Rurban Africa’s focus on
                closing the rural-urban education divide by ensuring children
                can present themselves with dignity and focus fully on learning.
              </Prose>
            </FadeIn>
            <Divider />
            <FadeIn>
              <SectionLabel>Community Activity</SectionLabel>
              <SectionHeading>
                Activity Spotlight: Launch of the Great Mission
              </SectionHeading>
              <Prose>
                The Great Mission was formally launched and implemented across 6
                schools spanning 5 communities. Through intentional engagement,
                many pupils and students responded by giving their lives to
                Christ. The programme emphasises setting young hearts and minds
                on Jesus Christ as the foundation for discovering and fulfilling
                their God-given, glorious, and enviable destinies.
              </Prose>
              <h3
                className="text-lg font-black text-zinc-900 dark:text-white mb-4 mt-8"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Key Outcomes
              </h3>
              <div className="space-y-5 mb-8">
                {[
                  "Spiritual awakening and commitments to Christ among participating pupils and students.",
                  "A shift in mindset from limitation by environment to hope anchored in faith.",
                  "Strengthened partnership with school leadership and community stakeholders.",
                  "Foundation laid for ongoing discipleship and character formation in the schools reached.",
                ].map((item) => (
                  <div
                    key={item}
                    className="pl-5 border-l-2 border-emerald-200 dark:border-emerald-800"
                  >
                    <p className="text-[14px] font-black text-zinc-800 dark:text-white mb-1">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
              <Prose>
                This initiative reflects Rurban Africa’s holistic approach which
                is combining educational support with the transformative power
                of the Gospel so that rural children are equipped both
                practically and spiritually to rise.
              </Prose>
            </FadeIn>
            <Divider />

            <FadeIn>
              <section className="relative my-10">
                <SectionLabel>Mission Alignment</SectionLabel>

                <SectionHeading>
                  Alignment with Organisational Mission
                </SectionHeading>

                {/* Mission statement */}
                <div className="relative mt-7 mb-8 pl-6 md:pl-8">
                  <div className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full bg-gradient-to-b from-emerald-500 via-emerald-600 to-amber-400" />

                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                  >
                    <p
                      className="text-[16px] md:text-[18px] leading-[1.9] text-zinc-700 dark:text-zinc-300"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      Rurban Africa focuses on rural and peri-urban communities
                      because they hold population, produce much of the
                      continent’s food, preserve cultural heritage, and contain
                      vast untapped potential. Yet these areas often face the
                      sharpest educational and opportunity gaps.
                    </p>
                  </motion.div>
                </div>

                {/* Supporting statement */}
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="text-sm md:text-base leading-relaxed text-zinc-600 dark:text-zinc-400 mb-8"
                >
                  By providing uniforms and launching the Great Mission, the
                  Foundation continues to:
                </motion.p>

                {/* Key outcomes */}
                <div className="relative">
                  <div className="flex items-center gap-4 mb-5">
                    <h3
                      className="text-lg md:text-xl font-bold text-zinc-900 dark:text-white whitespace-nowrap"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      Key Outcomes
                    </h3>

                    <div className="h-px flex-1 bg-gradient-to-r from-emerald-500/50 to-transparent" />
                  </div>

                  <div className="grid gap-3">
                    {[
                      "Bridge the rural-urban education divide.",
                      "Invest where need and potential intersect most strongly.",
                      "Plant seeds for a future in which every child, regardless of location, can thrive with pride, purpose, and possibility.",
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -18 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.5,
                          delay: i * 0.12,
                          ease: "easeOut",
                        }}
                        whileHover={{
                          x: 6,
                          transition: { duration: 0.2 },
                        }}
                        className="
              group relative flex items-start gap-4
              p-4 md:p-5 rounded-xl
              border border-zinc-200/70 dark:border-zinc-800
              bg-white/70 dark:bg-zinc-900/40
              hover:border-emerald-500/40
              hover:bg-emerald-50/60 dark:hover:bg-emerald-950/30
              hover:shadow-lg hover:shadow-emerald-900/5
              transition-all duration-300
              overflow-hidden
            "
                      >
                        {/* Hover accent */}
                        <span
                          className="
              absolute left-0 top-0 bottom-0 w-[3px]
              bg-emerald-500 scale-y-0 origin-center
              group-hover:scale-y-100
              transition-transform duration-300
            "
                        />

                        <span
                          className="
              shrink-0 flex items-center justify-center
              w-9 h-9 rounded-lg
              bg-emerald-100 text-emerald-800
              dark:bg-emerald-900/50 dark:text-emerald-300
              text-xs font-bold
              group-hover:bg-emerald-700
              group-hover:text-white
              transition-all duration-300
            "
                        >
                          0{i + 1}
                        </span>

                        <p
                          className="
              text-sm md:text-[15px] leading-relaxed
              text-zinc-700 dark:text-zinc-300
              pt-1.5
              group-hover:text-emerald-900
              dark:group-hover:text-emerald-100
              transition-colors duration-300
            "
                        >
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </FadeIn>

            <div className="my-8 relative bg-[#064e3b] rounded-2xl px-8 py-7 overflow-hidden">
              <span className="absolute -top-2 left-5 text-7xl text-amber-400/25 font-serif leading-none select-none">
                "
              </span>

              <div className="flex justify-center items-center relative z-10">
                <blockquote
                  className="text-emerald-50 text-[15px] italic leading-relaxed text-center"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  We remain committed to building the golden bridge between
                  rural and urban Africa.
                  <span className="mt-3 flex justify-center text-emerald-300/60 text-[12px] not-italic font-bold uppercase tracking-widest">
                    Together, we are building
                  </span>
                  <span className="mt-2 flex justify-center text-amber-400 text-[12px] not-italic font-bold uppercase tracking-widest">
                    One Africa. Two Worlds. One Future.
                  </span>
                </blockquote>
              </div>
            </div>
            <Divider />
            {/* OUTLOOK */}
            <FadeIn>
              <SectionLabel>Outlook for Q4 2026</SectionLabel>
              <SectionHeading>Looking Ahead – Q4 Priorities</SectionHeading>
              <Prose>
                The momentum from Q3 positions Rurban Africa to expand uniform
                support, deepen the Great Mission in additional schools and
                communities, and strengthen follow-up discipleship and
                educational programmes. Priority areas for the next quarter
                include:
              </Prose>
              <ul className="space-y-3 mb-6 pl-1">
                {[
                  "Scaling uniform provision to reach more pupils ahead of the new academic term.",
                  "Expanding the Great Mission footprint and establishing structured follow-up discipleship.",
                  "Strengthening partnerships with schools, community leaders, and faith-based stakeholders.",
                  "Documenting testimonies and impact stories for broader organisational learning and donor engagement.",
                ].map((item, i) => (
                  <BulletItem key={i}>{item}</BulletItem>
                ))}
              </ul>
            </FadeIn>
            <Divider />

            {/* CALL TO PARTNERSHIP */}
            <FadeIn>
              <div
                className="relative rounded-3xl overflow-hidden p-8 md:p-10"
                style={{
                  background:
                    "linear-gradient(160deg, #064e3b 0%, #052e20 55%, #021a0e 100%)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-[0.04] pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                  }}
                />
                <div className="absolute -top-20 right-0 w-64 h-64 rounded-full bg-amber-400/5 blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <span
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                    border border-amber-400/30 bg-amber-400/10 text-amber-400
                    text-[10px] font-black uppercase tracking-[0.28em] mb-5"
                  >
                    <Handshake size={11} />
                    Call to Partnership
                  </span>

                  <h2
                    className="text-2xl md:text-3xl font-black text-white leading-tight mb-4"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Join us in writing the next chapter
                  </h2>

                  <p className="text-emerald-100/65 text-[14px] leading-relaxed mb-2">
                    Q3 2026 reinforced Rurban Africa’s commitment to building
                    bridges between rural and urban Nigeria while investing in
                    the next generation. We are grateful to our partners,
                    volunteers for their collaboration. With sustained support,
                    we look forward to even greater transformation in the coming
                    quarters.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      to="/donate"
                      className="group inline-flex items-center gap-3
                        bg-amber-400 hover:bg-amber-300 text-black
                        px-7 py-4 rounded-full font-black text-sm
                        transition-colors shadow-xl shadow-black/20"
                    >
                      Donate now
                      <span className="bg-emerald-900 text-white rounded-full p-1.5 group-hover:rotate-45 transition-transform duration-300">
                        <ArrowUpRight size={14} strokeWidth={3} />
                      </span>
                    </Link>
                    <Link
                      to="/partner"
                      className="inline-flex items-center gap-3
                        border border-white/20 hover:border-white/40 hover:bg-white/5
                        text-white px-7 py-4 rounded-full font-black text-sm transition-all"
                    >
                      Partner with us
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          </article>

          {/* ── RIGHT: Sticky sidebar ── */}
          <aside className="hidden lg:flex flex-col gap-6 sticky top-24">
            {/* Download PDF */}
            <div className="bg-white dark:bg-[#064e3b]/30 border border-zinc-100 dark:border-[#064e3b] rounded-2xl p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-amber-500 dark:text-amber-400 mb-3">
                Full Report
              </p>
              <p className="text-[12px] text-zinc-500 dark:text-emerald-100/50 leading-relaxed mb-4">
                Download the complete Q3 2026 Impact Update as a PDF for sharing
                or offline reading.
              </p>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2
                  bg-[#064e3b] hover:bg-emerald-800
                  text-white px-4 py-3 rounded-xl
                  font-bold text-[13px] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Download size={13} />
                  Download PDF
                </span>
                <ArrowUpRight
                  size={13}
                  className="group-hover:rotate-45 transition-transform duration-300"
                />
              </a>
            </div>

            {/* Period */}
            <div className="bg-white dark:bg-[#064e3b]/30 border border-zinc-100 dark:border-[#064e3b] rounded-2xl p-5 space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-amber-500 dark:text-amber-400">
                Report Details
              </p>
              {[
                { label: "Period", value: "JULY – SEPTEMBER 2026" },
                { label: "Published", value: "SEPTEMBER 2026" },
                { label: "Coverage", value: "Delta State" },
                { label: "Published by", value: "Rurban Africa Team" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="text-[11px] text-zinc-400 dark:text-emerald-100/40">
                    {label}
                  </span>
                  <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 text-right">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {/* Donate CTA */}
            <div className="relative overflow-hidden rounded-2xl bg-[#064e3b] p-6">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 blur-2xl rounded-full pointer-events-none" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
                Support the mission
              </p>
              <h4
                className="text-base font-black text-white mb-4 leading-snug"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Help us reach more communities in Q4
              </h4>
              <Link
                to="/donate"
                className="group inline-flex items-center gap-2
                  bg-amber-400 hover:bg-amber-300 text-black
                  px-5 py-2.5 rounded-full font-bold text-sm transition-all"
              >
                Donate now
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-900 text-white group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight size={11} strokeWidth={3} />
                </span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
