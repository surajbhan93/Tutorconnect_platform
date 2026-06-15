import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect,  useState } from "react";
import {
  CheckCircle,
  BookOpen,
  Laptop,
  ShieldCheck,
  Wallet,
  PhoneCall,
} from "lucide-react";

import {
  ALLAHABAD_LOCATIONS,
  INTENTS,
  SUBJECTS,
} from "@/components/seo/seo.config";

import AllahabadSEO from "@/components/seo/AllahabadSEO";
import LocalSchema from "@/components/seo/LocalSchema";
import { ALLAHABAD_INTENT_CONTENT } from "@/components/seo/content/allahabadIntentContent";
import { ALLAHABAD_LOCATION_SNIPPETS } from "@/components/seo/content/allahabadLocationSnippets";
import AllahabadFAQSchema from "@/components/seo/Allahabad_FAQ";
import NavBar from "@/components/navbar/NavBar";
import Footer from "@/components/landing/Footer";
import { motion } from "framer-motion";

interface PageProps {
  location: string;
  intent: string;
}


/* =========================
   UX SIGNAL HELPERS
========================= */

// Static ratings (can come from DB later)
const AREA_RATINGS: Record<string, number> = {
  "Civil Lines": 4.8,
  Katra: 4.6,
  Naini: 4.2,
  Jhusi: 4.1,
  GeorgeTown: 4.7,
  Prayagraj: 4.9,
};

// Fallback demand numbers (SEO safe)
const FALLBACK_DEMAND = [
  20, 34, 40, 56, 10, 28, 45, 62,
  30, 25, 23, 56, 9, 10, 32, 42,
];

// Count-up animation hook
const useCountUp = (value: number) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.ceil(value / 15));

    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 40);

    return () => clearInterval(timer);
  }, [value]);

  return count;
};

// Demand helpers
const getTrend = (count: number) =>
  count >= 50 ? "↑" : count >= 30 ? "→" : "↓";

const getHeatmapClass = (count: number) =>
  count >= 60
    ? "bg-red-50 border-red-200"
    : count >= 40
    ? "bg-orange-50 border-orange-200"
    : "bg-blue-50 border-blue-200";

export default function AllahabadAutoPage({
  location,
  intent,
}: PageProps) {
  const title = `${intent} in ${location}, Allahabad | Verified Tutors`;
  const description = `Looking for ${intent} in ${location}, Allahabad? Hire verified and experienced tutors for all subjects and classes.`;
 
  // 🔥 CTA ROUTING LOGIC
  const intentLower = intent.toLowerCase();
const router = useRouter();

  const isFindTutor =
    intentLower.includes("home tutor") ||
    intentLower.includes("home tuition") ||
    intentLower.includes("private tutor") ||
    intentLower.includes("tutor near");

  const isBecomeTutor =
    intentLower.includes("become tutor") ||
    intentLower.includes("tutor job") ||
    intentLower.includes("teaching job");

  const primaryCTA = isFindTutor
    ? {
        text: "Find a Tutor",
        href: "/find-tutor-flow/create-account/?source=MOBILE_NAV&campaign=FIND_TUTOR",
      }
    : isBecomeTutor
    ? {
        text: "Become a Tutor",
        href: "/tutor-flow/tutor-registration/?role=tutor&source=MOBILE_NAV&campaign=BECOME_TUTOR",
      }
    : {
        text: "View Subject",
        href: "/subjects/",
      };

      const intentKey = intent.toLowerCase();
    const intentData = ALLAHABAD_INTENT_CONTENT[intentKey];

  return (
    <>
      {/* 🔥 GLOBAL + ALLAHABAD SEO */}
      <AllahabadSEO pageType="home" />

      {/* 🔥 PAGE-SPECIFIC SEO || setup */}
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link
          rel="canonical"
          href={`http://localhost:3000/allahabad/${location
            .toLowerCase()
            .replace(/\s+/g, "-")}/${intent
            .toLowerCase()
            .replace(/\s+/g, "-")}`}
        />
      </Head>

      {/* 🔥 LOCAL SCHEMA */}
      <LocalSchema />

      {/* 🔥 NAVBAR */}
      <NavBar />


      {/* 🔥 PAGE CONTENT */}
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 overflow-hidden">





  {/* ================= HERO ================= */}
  <section className="relative bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-600 text-white overflow-hidden">
    {/* Soft background glow */}
    <div className="absolute inset-0">
      <div className="absolute -top-32 -left-32 w-[450px] h-[450px] bg-white/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 -right-32 w-[450px] h-[450px] bg-white/10 rounded-full blur-[120px]" />
    </div>

    <div className="relative max-w-6xl mx-auto px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-extrabold leading-tight"
      >
        {intent} in {location}, Allahabad
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-6 text-lg md:text-xl text-indigo-100 max-w-3xl"
      >
        Students and parents in {location}, Allahabad trust Tutvex to find
        verified tutors for CBSE, ICSE, UP Board and competitive exams.
        Learn at home or online with flexible timings.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-10 flex flex-wrap gap-5"
      >
        <Link
          href={primaryCTA.href}
          className="bg-white text-indigo-700 px-8 py-4 rounded-2xl font-semibold shadow-xl hover:scale-105 transition"
        >
          {primaryCTA.text}
        </Link>

        <Link
          href="/tutors/"
          className="bg-white/10 backdrop-blur border border-white/30 px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-indigo-700 transition"
        >
          Browse Tutors
        </Link>
      </motion.div>
    </div>
  </section>

  {/* ================= CONTENT ================= */}
  <section className="max-w-6xl mx-auto px-6 py-20">
    <motion.p className="text-gray-700 text-lg leading-relaxed max-w-4xl">
  {ALLAHABAD_INTENT_CONTENT[intent.toLowerCase()]?.intro
    ?.replace("{location}", location)}
</motion.p>

{ALLAHABAD_LOCATION_SNIPPETS[location.toLowerCase()] && (
  <p className="mt-4 text-gray-600 max-w-4xl">
    {ALLAHABAD_LOCATION_SNIPPETS[location.toLowerCase()]}
  </p>
)}


    {/* ================= SUBJECTS ================= */}
          <h2 className="mt-14 text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
        Subjects Available
      </h2>


  <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
  {SUBJECTS.slice(0, 15).map((subject, i) => (
    <motion.div
      key={subject}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.04 }}
      viewport={{ once: true }}
      onClick={() =>
        router.push(
          "/subjects/?source=NAVBAR&campaign=SUBJECTS_NAV&medium=website"
        )
      }
      className="
        cursor-pointer
        relative rounded-2xl p-[1px]
        bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500
        hover:scale-[1.03] transition-all duration-300
      "
    >
      <div
        className="
          h-full rounded-2xl px-4 py-5
          bg-white/80 backdrop-blur-xl
          shadow-sm hover:shadow-xl
        "
      >
        <BookOpen className="mb-2 text-indigo-600" size={20} />
        <div className="font-semibold text-gray-800 text-sm">
          {subject} tutor in {location}
        </div>
      </div>
    </motion.div>
  ))}
</div>


       {intentData?.benefits && (
            <>
              <h2 className="mt-16 text-2xl font-bold text-gray-900">
                Benefits of {intent} in {location}
              </h2>

              <ul className="mt-8 grid sm:grid-cols-2 gap-6">
                {intentData.benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-sm"
                  >
                    <CheckCircle className="text-green-600 mt-1" size={22} />
                    <span className="text-gray-700 font-medium">
                      {benefit}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </>
          )}


{/*  */}

{/* ================= RELATED SEARCHES ================= */}
<h2 className="mt-20 text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
  Related Searches in Allahabad
</h2>

<div className="mt-10 rounded-3xl bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6 md:p-8">
  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
    {ALLAHABAD_LOCATIONS.slice(0, 6).map((area) => (
      <Link
        key={area}
        href="/tutors/"
        className="
          group
          rounded-2xl
          bg-white/80 backdrop-blur-md
          p-4
          shadow-sm
          hover:shadow-xl
          hover:-translate-y-1
          transition-all duration-300
        "
      >
        <span className="block text-sm font-semibold text-gray-800 group-hover:text-indigo-600 transition">
          {intent} in {area}, Allahabad
        </span>

        <span className="mt-1 inline-block text-xs text-gray-500 group-hover:text-indigo-500">
          Explore tutors →
        </span>
      </Link>
    ))}
  </div>
</div>

{/* ================= LOCAL DEMAND SNAPSHOT ================= */}
<section className="max-w-6xl mx-auto px-6 py-16">
  <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
    Tutor Availability Near {location}
  </h2>

  <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-5">
    {ALLAHABAD_LOCATIONS.slice(0, 6).map((area, index) => {
      const demand =
  FALLBACK_DEMAND[index % FALLBACK_DEMAND.length] ?? 20;

      const animated = useCountUp(demand);
      const rating = AREA_RATINGS[area] ?? 4.2;

      return (
        <div
          key={area}
          className={`relative rounded-2xl border p-5 ${getHeatmapClass(
            demand
          )}`}
        >
          {/* Demand Badge */}
          <span className="absolute top-4 right-4 text-xs font-bold text-indigo-700">
            {animated}+ Tutors
          </span>

          {/* Rating */}
          <span className="absolute top-4 left-4 text-xs font-semibold text-gray-700">
            ⭐ {rating}
          </span>

          {/* High Demand */}
          {demand >= 50 && (
            <span className="absolute bottom-4 right-4 text-[10px] px-2 py-1 rounded-full bg-red-100 text-red-700 font-semibold">
              High Demand
            </span>
          )}

          {/* Trend */}
          <span className="absolute bottom-4 left-4 text-lg">
            {getTrend(demand)}
          </span>

          <p className="text-sm font-semibold text-gray-800">
            Tutors in {area}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Popular choice near {location}
          </p>
        </div>
      );
    })}
  </div>
</section>


    {/* ================= WHY US ================= */}
  <h2 className="mt-20 text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
  Why Choose Tutvex?
</h2>

<p className="mt-4 max-w-2xl text-gray-600">
  Tutvex connects you with trusted, experienced tutors to deliver personalized
  learning — at your home or online — with complete transparency and flexibility.
</p>

<div className="mt-12 grid md:grid-cols-2 gap-6">
  {[
    {
      icon: ShieldCheck,
      title: "Verified Tutors",
      text: "All tutors are identity-verified and background-checked for safety and trust.",
      color: "from-green-400 to-emerald-500",
    },
    {
      icon: Laptop,
      title: "Online & Home Classes",
      text: "Choose between online learning or face-to-face home tuition as per your comfort.",
      color: "from-indigo-400 to-purple-500",
    },
    {
      icon: CheckCircle,
      title: "Tutors Near You",
      text: `Find experienced tutors available in and around ${location} for quick onboarding.`,
      color: "from-pink-400 to-rose-500",
    },
    {
      icon: Wallet,
      title: "Affordable Fees",
      text: "Flexible pricing with no hidden charges. Pay only for what you need.",
      color: "from-yellow-400 to-orange-500",
    },
  ].map((item, i) => (
    <motion.div
      key={i}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.12 }}
      viewport={{ once: true }}
      className="
        group
        relative rounded-3xl p-[1px]
        bg-gradient-to-br from-gray-200 to-gray-100
        hover:scale-[1.02] transition-all duration-300
      "
    >
      <div className="
        h-full rounded-3xl bg-white/90 backdrop-blur-xl
        p-6 shadow-sm hover:shadow-xl
      ">
        <div
          className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.color}
          flex items-center justify-center mb-4`}
        >
          <item.icon className="text-white" size={28} />
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-1">
          {item.title}
        </h3>

        <p className="text-sm text-gray-600 leading-relaxed">
          {item.text}
        </p>
      </div>
    </motion.div>
  ))}
</div>

  </section>

  {/* ================= FLOATING CTA ================= */}
  <motion.div
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ delay: 0.6, type: "spring", stiffness: 180 }}
    className="fixed bottom-6 right-6 z-50"
  >
    <Link
      href={primaryCTA.href}
      className="flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-7 py-4 rounded-full shadow-2xl hover:scale-105 transition"
    >
      <PhoneCall />
      Talk to a Tutor
    </Link>
  </motion.div>
</main>

  <AllahabadFAQSchema area={location} intent={intent} />


      {/* 🔥 FOOTER */}
      <Footer />
    </>
  );
}

/* ======================================================
   🔥 AUTO-GENERATE ALLAHABAD SEO PAGES
   ====================================================== */

export const getStaticPaths: GetStaticPaths = async () => {
  const paths: { params: { location: string; intent: string } }[] = [];

  ALLAHABAD_LOCATIONS.forEach((location) => {
    Object.values(INTENTS).forEach((intentGroup) => {
      intentGroup.forEach((intent) => {
        paths.push({
          params: {
            location: location.toLowerCase().replace(/\s+/g, "-"),
            intent: intent.toLowerCase().replace(/\s+/g, "-"),
          },
        });
      });
    });
  });

  return {
    paths,
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  return {
    props: {
      location: params?.location?.toString().replace(/-/g, " "),
      intent: params?.intent?.toString().replace(/-/g, " "),
    },
    revalidate: 86400, // daily
  };
};
