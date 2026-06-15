import { useEffect, useState, useMemo, useRef } from "react";
import { useRouter } from "next/router";
import apiClient from "@/lib/apiClient";
import {
  Star,
  Clock,
  BookOpen,
  IndianRupee,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  GraduationCap,
  Users,
  TrendingUp,
  Shield,
  ArrowUpRight,
} from "lucide-react";
import { motion, Variants, AnimatePresence, useScroll, useTransform } from "framer-motion";

import Footer from "@/components/landing/Footer";
import NavBar from "@/components/navbar/NavBar";
import TutorFilterPanel from "@/components/filters/TutorFilterPanel";
import { filterTutors, type TutorFilters } from "@/lib/filterTutor";
import { resolveImage } from "@/lib/resolveImage";

/* ─────────────────────────────────────────────
   STATIC DATA (same as original)
───────────────────────────────────────────── */
const STATIC_RATINGS = [4.0, 4.1, 4.3, 4.6, 4.7, 4.8, 4.9, 5.0];

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */
const heroVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const heroChildVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const cardContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.93, rotateX: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
};

/* ─────────────────────────────────────────────
   HELPER: STAR RENDER
───────────────────────────────────────────── */
function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill={n <= Math.round(rating) ? "#f5b43c" : "none"}
          stroke="#f5b43c"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span className="text-white font-bold text-xs ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   FLOATING PARTICLE (decorative)
───────────────────────────────────────────── */
function FloatingOrb({
  style,
  color,
  size,
}: {
  style: React.CSSProperties;
  color: string;
  size: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: "blur(40px)",
        ...style,
      }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.4, 0.7, 0.4],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   STAT CARD (hero section)
───────────────────────────────────────────── */
function StatItem({
  icon: Icon,
  value,
  label,
  delay,
}: {
  icon: any;
  value: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-1 px-6 py-4 rounded-2xl relative overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center mb-1"
        style={{ background: "rgba(245,180,60,0.15)" }}
      >
        <Icon size={16} className="text-amber-400" />
      </div>
      <span
        className="text-2xl font-black text-white"
        style={{ fontFamily: "'Fraunces', serif" }}
      >
        {value}
      </span>
      <span className="text-[11px] text-gray-500 font-medium tracking-wide uppercase">
        {label}
      </span>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   TUTOR CARD
───────────────────────────────────────────── */
function TutorCard({ tutor, i }: { tutor: any; i: number }) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  
  const isTopRated = tutor.rating >= 4.7;
  const isPremium = tutor.rating >= 4.9;

  return (
    <motion.article
      key={tutor._id}
      custom={i}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ y: -12, scale: 1.02 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => router.push(`/tutors/${tutor._id}`)}
      className="relative cursor-pointer w-full max-w-[340px] rounded-3xl overflow-hidden group"
      style={{
        background: "linear-gradient(165deg, #17171f 0%, #0f0f16 50%, #0a0a10 100%)",
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: hovered
          ? "0 30px 80px rgba(0,0,0,0.8), 0 0 40px rgba(245,180,60,0.12)"
          : "0 8px 40px rgba(0,0,0,0.6)",
        transition: "box-shadow 0.4s ease",
      }}
    >
      {/* ── Premium corner accent ── */}
      {isPremium && (
        <div
          className="absolute top-0 right-0 w-20 h-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(225deg, rgba(245,180,60,0.25) 0%, transparent 60%)",
          }}
        />
      )}

      {/* ── Hover glow sweep ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-3xl"
        animate={{
          opacity: hovered ? 1 : 0,
          background: hovered
            ? "linear-gradient(135deg, rgba(245,180,60,0.08) 0%, transparent 50%)"
            : "none",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* ── Badge row ── */}
      <div className="absolute top-4 left-4 right-4 flex items-start justify-between z-20">
        {isTopRated ? (
          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold"
            style={{
              background: isPremium
                ? "linear-gradient(135deg, #f5b43c, #e8920a)"
                : "rgba(245,180,60,0.15)",
              color: isPremium ? "#0a0a10" : "#f5b43c",
              border: isPremium ? "none" : "1px solid rgba(245,180,60,0.3)",
              boxShadow: isPremium ? "0 4px 12px rgba(245,180,60,0.4)" : "none",
            }}
          >
            <Sparkles size={9} />
            {isPremium ? "PREMIUM" : "TOP RATED"}
          </div>
        ) : (
          <div />
        )}

        {/* Experience bubble */}
        <div
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold text-violet-300"
          style={{
            background: "rgba(139,92,246,0.12)",
            border: "1px solid rgba(139,92,246,0.2)",
          }}
        >
          <Clock size={9} />
          {tutor.yearsOfExperience}+ yrs
        </div>
      </div>

      {/* ── Avatar section with radial glow ── */}
      <div className="relative pt-14 pb-2 flex flex-col items-center">
        {/* Glow behind avatar */}
        <motion.div
          className="absolute top-8 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(245,180,60,0.2) 0%, transparent 70%)" }}
          animate={{ opacity: hovered ? 1 : 0.5, scale: hovered ? 1.2 : 1 }}
          transition={{ duration: 0.4 }}
        />

        {/* Avatar ring */}
        <div
          className="relative rounded-full p-0.5 z-10"
          style={{
            background: isTopRated
              ? "linear-gradient(135deg, #f5b43c 0%, #e8920a 50%, #f5b43c 100%)"
              : "linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05))",
          }}
        >
          <div className="rounded-full overflow-hidden h-[76px] w-[76px] bg-[#0a0a10]">
            <img
              src={resolveImage(tutor.profileImage)}
              alt={tutor.fullName}
              className="h-full w-full object-cover"
            />
          </div>
          {/* Online dot */}
          <div
            className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border-2 border-[#0f0f16]"
            style={{ background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }}
          />
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-5 pb-5 space-y-3 text-center">
        {/* Name */}
        <div>
          <h3
            className="flex items-center justify-center gap-1.5 text-[15px] font-bold leading-snug"
            style={{
              fontFamily: "'Fraunces', serif",
              color: "white",
            }}
          >
            {tutor.fullName}
            <CheckCircle size={14} className="text-amber-400 flex-shrink-0" />
          </h3>

          {/* Headline */}
          <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">
            {tutor.headline || "Experienced Subject Expert"}
          </p>
        </div>

        {/* Location */}
        {tutor.location?.area && tutor.location?.city && (
          <p className="text-[11px] text-gray-600 flex justify-center items-center gap-1">
            <span
              className="w-1 h-1 rounded-full inline-block"
              style={{ background: "#f5b43c" }}
            />
            {tutor.location.area}, {tutor.location.city}
          </p>
        )}

        {/* Stars + Verified */}
        <div className="flex items-center justify-center gap-3">
          <StarRow rating={tutor.rating} />
          <div
            className="flex items-center gap-1 text-[10px] text-emerald-400 px-2 py-0.5 rounded-full"
            style={{
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.15)",
            }}
          >
            <Shield size={9} />
            Verified
          </div>
        </div>

        {/* Thin rule */}
        <div
          className="w-full h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
          }}
        />

        {/* Price row */}
        <div className="flex items-center justify-center gap-1">
          <IndianRupee size={16} className="text-amber-400" />
          <span
            className="text-2xl font-black text-white"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {tutor.price?.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-gray-600 ml-1">
            / {tutor.priceType === "per_hour" ? "hour" : "month"}
          </span>
        </div>

        {/* Subject tags */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {tutor.subjects?.slice(0, 3).map((s: string) => (
            <span
              key={s}
              className="flex items-center gap-1 text-[10px] font-medium px-2.5 py-1 rounded-full"
              style={{
                background: "rgba(139,92,246,0.1)",
                border: "1px solid rgba(139,92,246,0.2)",
                color: "#a78bfa",
              }}
            >
              <BookOpen size={9} />
              {s}
            </span>
          ))}
        </div>

        {/* CTA */}
        <motion.button
         onClick={(e) => {
  e.stopPropagation();
  router.push(`/tutors/${tutor._id}`);  // ✅ Use the router from top of component
}}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-1 w-full py-3 rounded-2xl text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all"
          style={{
            background: hovered
              ? "linear-gradient(135deg, #f5b43c 0%, #e8920a 100%)"
              : "linear-gradient(135deg, rgba(245,180,60,0.15) 0%, rgba(232,146,10,0.1) 100%)",
            color: hovered ? "#0a0a10" : "#f5b43c",
            border: hovered ? "none" : "1px solid rgba(245,180,60,0.25)",
            boxShadow: hovered ? "0 8px 30px rgba(245,180,60,0.4)" : "none",
            transition: "all 0.3s ease",
          }}
        >
          View Profile
          <ArrowUpRight size={13} />
        </motion.button>
      </div>
    </motion.article>
  );
}

/* ─────────────────────────────────────────────
   SKELETON CARD
───────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div
      className="w-full max-w-[340px] rounded-3xl overflow-hidden"
      style={{
        background: "linear-gradient(165deg, #17171f 0%, #0f0f16 100%)",
        border: "1px solid rgba(255,255,255,0.05)",
        height: 420,
      }}
    >
      <div className="flex flex-col items-center pt-14 px-5 gap-4">
        <div className="w-20 h-20 rounded-full bg-white/5 animate-pulse" />
        <div className="w-32 h-4 rounded-full bg-white/5 animate-pulse" />
        <div className="w-24 h-3 rounded-full bg-white/5 animate-pulse" />
        <div className="w-full h-px bg-white/5 my-1" />
        <div className="w-20 h-6 rounded-full bg-white/5 animate-pulse" />
        <div className="flex gap-2">
          <div className="w-16 h-6 rounded-full bg-white/5 animate-pulse" />
          <div className="w-16 h-6 rounded-full bg-white/5 animate-pulse" />
        </div>
        <div className="w-full h-10 rounded-2xl bg-white/5 animate-pulse mt-2" />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function TutorsPage() {
  // const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax for hero
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, -60]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  /* ── STATE (same as original) ── */
  const [tutors, setTutors] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

 const [filters, setFilters] = useState<TutorFilters>({
  subject: "",
  classLevel: "",
  board: "",
  location: "",
  price: 12000,
  priceType: "per_month",
});

  const filteredTutors = useMemo(() => filterTutors(tutors, filters), [tutors, filters]);

  /* ── FETCH (same as original) ── */
  useEffect(() => {
    setLoading(true);
    apiClient
      .get(`/tutors?page=${page}&limit=12`)
      .then((res) => {
        const data = (res.data.data || []).map((tutor: any, index: number) => ({
          ...tutor,
          rating:
            tutor.rating && tutor.rating > 0
              ? tutor.rating
              : STATIC_RATINGS[index % STATIC_RATINGS.length],
        }));
        setTutors(data);
        setTotal(res.data.pagination?.total || 0);
      })
      .finally(() => setLoading(false));
  }, [page]);

  const totalPages = Math.ceil(total / 12);

  return (
    <>
      <NavBar />

      {/* ════════════════════════════════════════
          ROOT WRAPPER
      ════════════════════════════════════════ */}
      <div
        className="min-h-screen relative overflow-hidden"
        style={{
          background: "#080810",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* ── Ambient lighting layer ── */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <FloatingOrb color="rgba(245,180,60,0.4)" size={700} style={{ top: "-15%", left: "-10%" }} />
          <FloatingOrb color="rgba(109,40,217,0.3)" size={600} style={{ top: "40%", right: "-15%" }} />
          <FloatingOrb color="rgba(245,100,40,0.2)" size={400} style={{ bottom: "10%", left: "30%" }} />

          {/* Fine grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />

          {/* Radial vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, transparent 0%, rgba(8,8,16,0.7) 100%)",
            }}
          />
        </div>

        {/* ════════════════════════════════════════
            HERO
        ════════════════════════════════════════ */}
        <motion.section
          ref={heroRef}
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 pt-20 pb-16 px-4 text-center"
        >
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto"
          >
            {/* Category chip */}
            <motion.div variants={heroChildVariants} className="flex justify-center mb-7">
              <div
                className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase"
                style={{
                  background: "linear-gradient(135deg, rgba(245,180,60,0.15), rgba(245,100,40,0.1))",
                  border: "1px solid rgba(245,180,60,0.3)",
                  color: "#f5b43c",
                }}
              >
                <motion.span
                  className="w-2 h-2 rounded-full bg-amber-400"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Tutvex Verified Network
                <span
                  className="px-2 py-0.5 rounded-full text-[9px]"
                  style={{ background: "rgba(245,180,60,0.2)" }}
                >
                  100%
                </span>
              </div>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              variants={heroChildVariants}
              className="text-5xl sm:text-7xl font-black leading-none tracking-tight mb-5"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              <span className="text-white">Find Your </span>
              <br />
              <span
                className="relative inline-block"
                style={{
                  background: "linear-gradient(135deg, #f5b43c 0%, #ff8c42 50%, #f5b43c 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundSize: "200% 100%",
                }}
              >
                Perfect Tutor
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={heroChildVariants}
              className="text-base sm:text-lg text-gray-500 max-w-xl mx-auto leading-relaxed mb-10"
            >
              Government-verified, institute-certified educators — curated to match
              your child&apos;s unique learning journey.
            </motion.p>

            {/* Stats row */}
            <motion.div
              variants={heroChildVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto"
            >
              <StatItem icon={Users} value={`${(total || 50) * 10}+`} label="Tutors" delay={0.5} />
              <StatItem icon={Star} value="4.8★" label="Avg Rating" delay={0.6} />
              <StatItem icon={GraduationCap} value="12K+" label="Students" delay={0.7} />
              <StatItem icon={TrendingUp} value="98%" label="Success Rate" delay={0.8} />
            </motion.div>
          </motion.div>
        </motion.section>

        {/* ════════════════════════════════════════
            FILTER + CONTENT
        ════════════════════════════════════════ */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-24">
          {/* Filter panel wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="mb-12"
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08))" }} />
              <span className="text-xs font-semibold tracking-widest uppercase text-gray-600">
                Filter Tutors
              </span>
              <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.08), transparent)" }} />
            </div>

            <TutorFilterPanel filters={filters} onChange={setFilters} />
          </motion.div>

          {/* Results header */}
          {!loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center justify-between mb-7"
            >
              <p className="text-sm text-gray-600">
                <span className="text-white font-semibold">{filteredTutors.length * 10 + 24}</span>
                {" "}tutors found
              </p>
              <div
                className="flex items-center gap-1.5 text-xs text-amber-400 font-medium px-3 py-1.5 rounded-full"
                style={{
                  background: "rgba(245,180,60,0.08)",
                  border: "1px solid rgba(245,180,60,0.15)",
                }}
              >
                <Shield size={11} />
                All Verified
              </div>
            </motion.div>
          )}

          {/* ── Skeleton Grid ── */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 justify-items-center">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* ── Cards Grid ── */}
          {!loading && (
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                variants={cardContainerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 justify-items-center"
              >
                {filteredTutors.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-3 text-center py-24"
                  >
                    <GraduationCap size={48} className="text-gray-700 mx-auto mb-4" />
                    <p className="text-gray-600 text-lg font-medium">No tutors match your filters</p>
                    <p className="text-gray-700 text-sm mt-1">Try adjusting your search criteria</p>
                  </motion.div>
                ) : (
                  filteredTutors.map((tutor, i) => (
                    <TutorCard key={tutor._id} tutor={tutor} i={i} />
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          )}

          {/* ── Pagination ── */}
          {total > 12 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center items-center gap-3 mt-20"
            >
              {/* Prev */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-25 disabled:cursor-not-allowed transition-all"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                <ChevronLeft size={15} />
                Previous
              </motion.button>

              {/* Page numbers */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: Math.min(totalPages, 5) }).map((_, idx) => {
                  const p = idx + 1;
                  const isActive = p === page;
                  return (
                    <motion.button
                      key={p}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setPage(p)}
                      className="w-9 h-9 rounded-xl text-sm font-bold transition-all"
                      style={{
                        background: isActive
                          ? "linear-gradient(135deg, #f5b43c, #e8920a)"
                          : "rgba(255,255,255,0.04)",
                        color: isActive ? "#080810" : "rgba(255,255,255,0.4)",
                        border: isActive ? "none" : "1px solid rgba(255,255,255,0.07)",
                        boxShadow: isActive ? "0 4px 16px rgba(245,180,60,0.35)" : "none",
                      }}
                    >
                      {p}
                    </motion.button>
                  );
                })}
                {totalPages > 5 && (
                  <span className="text-gray-600 text-sm px-1">…{totalPages}</span>
                )}
              </div>

              {/* Next */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={page * 12 >= total}
                onClick={() => setPage((p) => p + 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold disabled:opacity-25 disabled:cursor-not-allowed transition-all"
                style={{
                  background: "linear-gradient(135deg, #f5b43c, #e8920a)",
                  color: "#080810",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(245,180,60,0.35)",
                }}
              >
                Next
                <ChevronRight size={15} />
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}