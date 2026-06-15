import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import { Loader2, PhoneCall, BookOpen, GraduationCap, Star, Users, MapPin, ChevronRight, Link } from "lucide-react";
// import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import NavBar from "@/components/navbar/NavBar";
import Footer from "@/components/landing/Footer";
import { ALLAHABAD_LOCATION_SNIPPETS } from "@/components/seo/content/allahabadLocationSnippets";
import { ALLAHABAD_LOCATIONS } from "@/components/seo/seo.config";
import AllahabadFAQSchema from "@/components/seo/Allahabad_FAQ";
    //  import { MapPin } from "lucide-react";
/* =========================
   CONTACT CONFIG
========================= */
const PHONE_NUMBER = "+919305275932";
const WHATSAPP_NUMBER = "919305275932";
const WHATSAPP_DEFAULT_MSG = "Hello%2C%20I%20need%20a%20tutor%20in%20Allahabad";
const GOOGLE_BUSINESS_LINK = "https://share.google/oKTqJ3FG9FBYYV5pW";

/* =========================
   FALLBACK COUNTS
========================= */
const FALLBACK_COUNTS = [
  20, 34, 40, 56, 10, 28, 45, 62,
  30, 25, 23, 56, 9, 10, 32, 42,
];

const getFallbackNumeric = (index: number): number =>
  FALLBACK_COUNTS[index % FALLBACK_COUNTS.length] ?? 20;

/* =========================
   AREA RATINGS
========================= */
const AREA_RATINGS: Record<string, number> = {
  "Civil Lines": 4.8,
  Katra: 4.6,
  Naini: 4.2,
  Jhusi: 4.1,
  GeorgeTown: 4.7,
  Prayagraj: 4.9,
};

/* =========================
   COUNT UP HOOK
========================= */
const useCountUp = (value: number) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.ceil(value / 15));
    const interval = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [value]);

  return count;
};

/* =========================
   AREA CARD COMPONENT
========================= */
function AreaCard({
  area,
  index,
  count,
  onRedirect,
}: {
  area: string;
  index: number;
  count: number;
  onRedirect: (url: string) => void;
}) {
  // const animated = useCountUp(count);
  const rating = AREA_RATINGS[area] ?? 4.0;
  const animated = useCountUp(count); // Safe hai!
  const demand =
    count >= 60 ? "High Demand" : count >= 40 ? "Rising" : "Available";
  const demandColor =
    count >= 60
      ? "bg-red-100 text-red-700 border-red-200"
      : count >= 40
      ? "bg-amber-100 text-amber-700 border-amber-200"
      : "bg-emerald-100 text-emerald-700 border-emerald-200";

  const ringColor =
    count >= 60
      ? "ring-red-200"
      : count >= 40
      ? "ring-amber-200"
      : "ring-sky-200";

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
      onClick={() => onRedirect(`/tutors?city=allahabad&area=${area}`)}
      className={`group relative w-full text-left bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ring-1 ${ringColor} hover:ring-2`}
    >
      {/* Demand badge */}
      <span
        className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${demandColor} mb-3`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current" />
        {demand}
      </span>

      {/* Area name */}
      <h3 className="text-base font-bold text-gray-900 group-hover:text-indigo-600 transition-colors leading-tight">
        <MapPin className="inline-block w-3.5 h-3.5 mr-1 text-indigo-400" />
        {area}
      </h3>

      <p className="text-xs text-gray-500 mt-0.5">Home Tutor Available</p>

      {/* Stats row */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1 text-amber-500">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-gray-700">{rating}</span>
        </div>

        <div className="flex items-center gap-1 text-indigo-600">
          <Users className="w-3.5 h-3.5" />
          <span className="text-xs font-bold">{animated}+ tutors</span>
        </div>
      </div>

      {/* Arrow */}
      <ChevronRight className="absolute top-5 right-4 w-4 h-4 text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all" />
    </motion.button>
  );
}

/* =========================
   MAIN PAGE
========================= */
export default function AllahabadLandingPage() {
  const [loading, setLoading] = useState(false);
  const [areaTutorCount, setAreaTutorCount] = useState<Record<string, number>>(
    {}
  );
  const [totalTutors, setTotalTutors] = useState(800);

  useEffect(() => {
    fetch("/api/tutors/count?city=allahabad")
      .then((res) => res.json())
      .then((data) => {
        setTotalTutors(data.total || 800);
        setAreaTutorCount(data.areas || {});
      })
      .catch(() => {
        setTotalTutors(800);
        setAreaTutorCount({});
      });
  }, []);

  const sortedAreas = useMemo(() => {
    return [...ALLAHABAD_LOCATIONS].sort((a, b) => {
      const aCount =
        areaTutorCount[a] ?? getFallbackNumeric(ALLAHABAD_LOCATIONS.indexOf(a));
      const bCount =
        areaTutorCount[b] ?? getFallbackNumeric(ALLAHABAD_LOCATIONS.indexOf(b));
      if (bCount !== aCount) return bCount - aCount;
      const aRating = AREA_RATINGS[a] ?? 4.0;
      const bRating = AREA_RATINGS[b] ?? 4.0;
      return bRating - aRating;
    });
  }, [areaTutorCount]);

  const handleRedirect = (url: string) => {
    setLoading(true);
    setTimeout(() => (window.location.href = url), 700);
  };

  const animatedTotal = useCountUp(totalTutors);

  return (
    <>
      <Head>
        <title>
          Home Tutors in Allahabad (Prayagraj) | Verified Teachers – Tutvex
        </title>
        <meta
          name="description"
          content="Find verified home tutors in Allahabad (Prayagraj) across Civil Lines, Katra, Naini, Jhusi and more."
        />
      </Head>

      <NavBar />

      {/* ── TOP CONTACT BAR ── */}
      <div className="w-full bg-indigo-950 text-indigo-100 text-sm py-2.5 px-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 z-40">
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="flex items-center gap-2 font-semibold hover:text-white transition whitespace-nowrap"
        >
          <span className="text-green-400">📞</span> Call Now: {PHONE_NUMBER}
        </a>
        <span className="hidden sm:inline opacity-30">|</span>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_DEFAULT_MSG}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-semibold hover:text-white transition whitespace-nowrap"
        >
          <span className="text-green-400">💬</span> WhatsApp pe Chat Karo
        </a>
        <span className="hidden sm:inline opacity-30">|</span>
        <a
          href={GOOGLE_BUSINESS_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 font-medium hover:text-white transition whitespace-nowrap"
        >
          ⭐ 4.9 Google Rating
        </a>
      </div>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-[#0a0e2a]">
        {/* Decorative education circles */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="absolute top-1/2 -left-24 w-[320px] h-[320px] rounded-full bg-purple-600/15 blur-3xl" />
          {/* Dotted grid */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-15">
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Prayagraj's Most Trusted Tutor Platform
          </motion.div>

          {/* Gradient Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight"
          >
            <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Verified Home Tutors
            </span>
            <br />
            <span className="text-white">in Allahabad</span>{" "}
            <span className="text-indigo-300 text-3xl md:text-4xl font-bold">
              (Prayagraj)
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed"
          >
            Choose from{" "}
            <span className="font-bold text-white">{animatedTotal}+</span>{" "}
            background-verified tutors across Allahabad — CBSE, ICSE, UP Board
            &amp; competitive exams.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            {/* Primary CTA */}
            <button
              onClick={() =>
                handleRedirect(
                  "/subjects/?source=ALLAHABAD_HERO&campaign=SUBJECTS"
                )
              }
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-indigo-900/50 hover:shadow-indigo-800/60 hover:scale-105 transition-all duration-200 text-base"
            >
              <BookOpen className="w-4 h-4" />
              Browse Subjects in Your Area
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_DEFAULT_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-emerald-900/30 hover:shadow-emerald-700/40 hover:scale-105 transition-all duration-200 text-base"
            >
              💬 WhatsApp Karo
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
           <a
              href={GOOGLE_BUSINESS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/20 hover:scale-105 transition-all duration-200 cursor-pointer"
            >
              ⭐⭐⭐⭐⭐
              <span className="text-slate-300">Rated 4.9/5 on Google by our students</span>

              {/* Click indicator icon */}
              <ExternalLink size={16} className="opacity-80" />
            </a>

            <span className="inline-flex items-center gap-2 bg-white/8 border border-white/10 backdrop-blur px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200">
              ✅ Background Verified Tutors
            </span>

            <span className="inline-flex items-center gap-2 bg-white/8 border border-white/10 backdrop-blur px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200">
              🏠 Home + Online Classes
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── STATS BAND ── */}
      <div className="bg-indigo-600">
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[
            { icon: "👨‍🏫", value: `${animatedTotal}+`, label: "Verified Tutors" },
            { icon: "📍", value: "30+", label: "Areas Covered" },
            { icon: "⭐", value: "4.9", label: "Avg Rating" },
            { icon: "📚", value: "100+", label: "Subjects" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-3xl font-extrabold">{s.value}</div>
              <div className="text-indigo-200 text-sm mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── LOCAL SEO CONTENT ── */}


<section className="max-w-7xl mx-auto px-6 mt-24">

  {/* Heading */}
  <div className="flex items-center gap-4 mb-12">
    <div className="w-2 h-10 rounded-full bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 shadow-md" />
    
    <div>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
        Area-wise Home Tuition in Allahabad
      </h2>
      <p className="text-gray-500 text-sm mt-1">
        Trusted tutors available across all major areas
      </p>
    </div>
  </div>

  {/* Grid */}
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {Object.entries(ALLAHABAD_LOCATION_SNIPPETS).map(([area, desc]) => (
      
      <div
        key={area}
        className="group relative p-[1px] rounded-2xl bg-gradient-to-br from-indigo-200/40 via-purple-200/30 to-pink-200/40 hover:from-indigo-400/40 hover:to-purple-400/40 transition-all duration-300"
      >
        {/* Inner Card */}
        <div className="h-full bg-white/80 backdrop-blur-xl rounded-2xl p-5 flex flex-col gap-3 border border-white/40 shadow-sm group-hover:shadow-lg transition-all duration-300">
          
          {/* Top Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              
              <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white transition">
                <MapPin className="w-4 h-4" />
              </div>

              <h3 className="text-sm font-semibold text-gray-900 capitalize">
                {area}
              </h3>
            </div>

            {/* Badge */}
            <span className="text-[10px] px-2 py-1 rounded-full bg-green-100 text-green-600 font-medium">
              Available
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed">
            {desc}
          </p>

          {/* Bottom subtle CTA */}
          <div className="mt-auto pt-2">
           <Link href="/tutors">
            <span className="text-xs font-medium text-indigo-600 group-hover:underline cursor-pointer">
              Find Tutors →
            </span>
</Link>
          </div>

        </div>
      </div>
    ))}

  </div>

</section>

      {/* ── AREA GRID ── */}
      <section className="mt-20 bg-gradient-to-b from-slate-50 to-indigo-50/40">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-purple-500 to-pink-500" />
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Find Tutors Near You
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Sorted by tutor availability &amp; rating
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sortedAreas.map((area, index) => {
              const count =
                areaTutorCount[area] ?? getFallbackNumeric(index);
              return (
                <AreaCard
                  key={area}
                  area={area}
                  index={index}
                  count={count}
                  onRedirect={handleRedirect}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Get a verified tutor in 3 simple steps
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              emoji: "🔍",
              title: "Choose Your Area",
              desc: "Select your locality in Allahabad from our verified tutor map.",
            },
            {
              step: "02",
              emoji: "👩‍🏫",
              title: "Pick Your Tutor",
              desc: "Browse profiles, ratings, and verified credentials.",
            },
            {
              step: "03",
              emoji: "📘",
              title: "Start Learning",
              desc: "Book your first class and start improving your grades!",
            },
          ].map((s) => (
            <div
              key={s.step}
              className="relative bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <span className="absolute top-5 right-5 text-4xl font-black text-indigo-50 select-none">
                {s.step}
              </span>
              <div className="text-3xl mb-4">{s.emoji}</div>
              <h3 className="font-bold text-gray-900 text-base">{s.title}</h3>
              <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() =>
              handleRedirect("/tutors/?source=ALLAHABAD_HOW&campaign=HOW_IT_WORKS")
            }
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold px-10 py-4 rounded-2xl shadow-lg shadow-indigo-200 hover:scale-105 transition-all duration-200 text-base"
          >
            <GraduationCap className="w-5 h-5" />
            Find My Tutor Now
          </button>
        </div>
      </section>

      {/* ── FLOATING CTAs ── */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
        <motion.a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_DEFAULT_MSG}`}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 180 }}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-3 rounded-full shadow-2xl hover:scale-105 transition font-bold text-sm"
        >
          💬 WhatsApp
        </motion.a>

        <motion.a
          href={`tel:${PHONE_NUMBER}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.65, type: "spring", stiffness: 180 }}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-6 py-3 rounded-full shadow-2xl hover:scale-105 transition font-bold text-sm"
        >
          <PhoneCall size={15} />
          Call Now
        </motion.a>
      </div>

      {/* ── LOADER ── */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-white px-8 py-6 shadow-2xl">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            <p className="text-gray-700 font-medium text-sm">
              Finding best tutors for you…
            </p>
          </div>
        </div>
      )}

      <AllahabadFAQSchema area="Allahabad" intent="" />
      <Footer />
    </>
  );
}