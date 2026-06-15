import Head from "next/head";
import { motion } from "framer-motion";
import Footer from "@/components/landing/Footer";
import NavBar from "@/components/navbar/NavBar";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import DemoRequestModal from "@/components/tutor-flow/DemoRequestModal";
import AddTutorReview from "./AddTutorReview";
import {
  Star,
  BookOpen,
  Clock,
  Languages,
  GraduationCap,
  Users,
  IndianRupee,
  CheckCircle,
  CalendarDays,
  ShieldCheck,
  Headphones,
  Monitor,
  AlertCircle,
  MapPin,
  Award,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import publicApi from "@/lib/publicApi";
import apiClient from "@/lib/apiClient";
import { GetServerSideProps } from "next";
import { resolveImage } from "@/lib/resolveImage";
import toast from "react-hot-toast";
import ssrApi from "@/lib/ssrApi";
const STATIC_RATINGS = [4.0, 4.1, 4.3, 4.6, 4.7, 4.2, 4.9, 5.0];

type TutorLocation = {
  city?: string;
  area?: string;
  state?: string;
};

type Tutor = {
  _id: string;
  fullName: string;
  profileImage?: string;
  headline?: string;
  rating?: number;
  totalStudents?: number;
  price?: number;
  priceType?: "per_hour" | "per_month";
  bio?: string;
  subjects?: string[];
  languages?: string[];
  yearsOfExperience?: number;
  qualification?: string;
  college?: string;
  classesTaught?: string[];
  teachingMode?: string;
  availability?: string[] | string;
  location?: TutorLocation;
};

type TutorProfileProps = {
  tutor: Tutor;
};

// export const getServerSideProps: GetServerSideProps = async (ctx) => {
//   const id = ctx.params?.id as string;
//   try {
//     const res = await publicApi.get(`/tutors/${id}`);
//     return { props: { tutor: res.data.data } };
//   } catch {
//     return { notFound: true };
//   }
// };
export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const id = ctx.params?.id as string;

  try {
    const res = await ssrApi.get(`/tutors/${id}`);
    return {
      props: {
        tutor: res.data.data,
      },
    };
  } catch (err) {
    return { notFound: true };
  }
};

const StarRating = ({ rating }: { rating: number }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < full ? "#F59E0B" : i === full && half ? "url(#half)" : "none"}
          stroke="#F59E0B"
          strokeWidth="1.5"
        >
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
};

export default function TutorProfile({ tutor }: TutorProfileProps) {
  if (!tutor) return null;

  const [showDemoModal, setShowDemoModal] = useState(false);
  const router = useRouter();
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // useEffect(() => {
  //   if (!tutor?._id) return;
  //   apiClient
  //     .get(`/tutors/${tutor._id}/reviews`)
  //     .then((res) => setReviews(res.data.data || []))
  //     .catch(() => {})
  //     .finally(() => setReviewsLoading(false));
  // }, [tutor?._id]);
  useEffect(() => {
  if (!router.isReady) return;

  const { action } = router.query;

  // check login
  const authStorage = localStorage.getItem("auth-storage");
  const token = authStorage ? JSON.parse(authStorage)?.state?.token : null;

  if (token && action === "demo") {
    setShowDemoModal(true);
  }
}, [router.isReady]);

  useEffect(() => {
  if (!tutor?._id) return;

apiClient
      .get(`/tutors/${tutor._id}/reviews`)
      .then((res) => setReviews(res.data.data || []))
      .finally(() => setReviewsLoading(false));
  }, [tutor?._id]);


  if (!tutor) {
    return <div className="p-10 text-center">Loading...</div>;
  }
  
  const handleDemoClick = () => {
    if (typeof window === "undefined") return;
    const authStorage = localStorage.getItem("auth-storage");
    const token = authStorage ? JSON.parse(authStorage)?.state?.token : null;
    if (!token) {
      toast.custom(
        (t) => (
          <div className={`${t.visible ? "animate-enter" : "animate-leave"} max-w-md w-full bg-white shadow-2xl rounded-2xl pointer-events-auto flex gap-4 p-4 border-l-4 border-red-500`}>
            <div className="flex-shrink-0">
              <div className="h-10 w-10 flex items-center justify-center rounded-full bg-red-100">
                <AlertCircle className="text-red-600" size={22} />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">Login Required</p>
              <p className="mt-1 text-sm text-gray-600">Please login first, then send demo request.</p>
            </div>
            <button onClick={() => toast.dismiss(t.id)} className="text-gray-400 hover:text-gray-600">✕</button>
          </div>
        ),
        { duration: 3000 }
      );
      // router.push(`/login?redirect=/tutors/${tutor._id}`);
      router.push(`/login?redirect=/tutors/${tutor._id}&action=demo`);
      return;
    }
    setShowDemoModal(true);
  };

  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const effectiveRating: number =
    typeof tutor.rating === "number" && tutor.rating > 0
      ? tutor.rating
      : STATIC_RATINGS[tutor._id ? tutor._id.length % STATIC_RATINGS.length : 0] ?? 4.2;

  const isTopRated = effectiveRating >= 4.0;

  const detailItems = [
    { icon: BookOpen, label: "Subjects", value: tutor.subjects?.join(", ") || "Not specified" },
    { icon: Languages, label: "Languages", value: tutor.languages?.join(", ") || "Not specified" },
    { icon: Clock, label: "Experience", value: `${tutor.yearsOfExperience}+ years` },
    { icon: GraduationCap, label: "Qualification", value: tutor.qualification || "Not specified" },
    { icon: GraduationCap, label: "College", value: tutor.college || "Not specified" },
    { icon: Users, label: "Classes", value: tutor.classesTaught?.join(", ") || "Not specified" },
    { icon: Monitor, label: "Teaching Mode", value: tutor.teachingMode || "Not specified" },
    {
      icon: MapPin,
      label: "Location",
      value: [tutor.location?.area, tutor.location?.city, tutor.location?.state].filter(Boolean).join(", ") || "Not specified",
    },
    {
      icon: CalendarDays,
      label: "Availability",
      value: Array.isArray(tutor.availability) ? tutor.availability.join(", ") : tutor.availability || "Not specified",
    },
  ];

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        .profile-root {
          font-family: 'DM Sans', sans-serif;
        }
        .display-font {
          font-family: 'Playfair Display', serif;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.6);
        }

        .premium-gradient {
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
        }

        .gold-shimmer {
          background: linear-gradient(90deg, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C);
          background-size: 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }

        @keyframes shimmer {
          0% { background-position: 0% }
          100% { background-position: 200% }
        }

        .avatar-ring {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 3px;
          border-radius: 9999px;
        }

        .book-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .book-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .book-btn:hover::after { opacity: 1; }
        .book-btn span { position: relative; z-index: 1; }

        .day-available {
          background: linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%);
          color: #166534;
          border: 1px solid #86efac;
        }
        .day-unavailable {
          background: #f3f4f6;
          color: #9ca3af;
        }

        .stat-pill {
          background: linear-gradient(135deg, #f8f9ff 0%, #eef2ff 100%);
          border: 1px solid #e0e7ff;
        }

        .section-card {
          background: rgba(255,255,255,0.9);
          border: 1px solid rgba(99, 102, 241, 0.08);
          box-shadow: 0 4px 24px rgba(99, 102, 241, 0.07), 0 1px 3px rgba(0,0,0,0.04);
        }

        .detail-row:hover {
          background: rgba(99, 102, 241, 0.04);
          border-radius: 10px;
        }

        .review-card {
          background: linear-gradient(135deg, #fafbff 0%, #f5f7ff 100%);
          border: 1px solid #e8eaf6;
        }
      `}</style>

      <NavBar />
      <Head>
        <title>{tutor.fullName} | Tutor Profile</title>
      </Head>

      <main className="profile-root min-h-screen px-4 py-10" style={{ background: "linear-gradient(160deg, #f0f4ff 0%, #faf5ff 50%, #f0f9ff 100%)" }}>

        {/* Decorative blobs */}
        <div style={{ position: "fixed", top: "-120px", right: "-120px", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
        <div style={{ position: "fixed", bottom: "-100px", left: "-80px", width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

        <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-7">

          {/* ══════════════════ LEFT STICKY CARD ══════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:sticky lg:top-8 lg:self-start"
          >
            <div className="section-card rounded-3xl p-7 text-center relative overflow-hidden">
              {/* Top accent line */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #667eea, #764ba2, #f093fb)" }} />

              {/* Avatar */}
              <div className="relative inline-block">
                <div className="avatar-ring">
                  <img
                    src={resolveImage(tutor.profileImage)}
                    className="h-28 w-28 rounded-full object-cover"
                    alt={tutor.fullName}
                  />
                </div>
                {isTopRated && (
                  <div style={{
                    position: "absolute", bottom: 2, right: 2,
                    background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                    borderRadius: "9999px", padding: "3px 8px",
                    fontSize: "10px", fontWeight: 700, color: "#fff",
                    boxShadow: "0 2px 8px rgba(245,158,11,0.4)",
                    border: "2px solid white"
                  }}>
                    ✦ TOP
                  </div>
                )}
              </div>

              {/* Name + verified */}
              <h1 className="display-font mt-5 text-2xl font-bold text-gray-900 flex items-center justify-center gap-2">
                {tutor.fullName}
                <span title="Verified Tutor" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}>
                  <CheckCircle size={13} color="white" />
                </span>
              </h1>

              <p className="text-gray-500 text-sm mt-1 leading-relaxed px-2">{tutor.headline}</p>

              {tutor.location?.area && tutor.location?.city && (
                <p className="mt-2 text-sm text-indigo-500 flex items-center justify-center gap-1 font-medium">
                  <MapPin size={13} />
                  {tutor.location.area}, {tutor.location.city}
                </p>
              )}

              {/* Stats pills */}
              <div className="flex justify-center gap-3 mt-4">
                <div className="stat-pill rounded-2xl px-3 py-2 text-center">
                  <StarRating rating={effectiveRating} />
                  <p className="text-xs text-gray-500 mt-0.5 font-medium">{effectiveRating} Rating</p>
                </div>
                <div className="stat-pill rounded-2xl px-3 py-2 text-center">
                  <div className="flex justify-center"><Users size={15} className="text-indigo-500" /></div>
                  <p className="text-xs text-gray-500 mt-0.5 font-medium">{tutor.totalStudents || 0} Students</p>
                </div>
                <div className="stat-pill rounded-2xl px-3 py-2 text-center">
                  <div className="flex justify-center"><TrendingUp size={15} className="text-emerald-500" /></div>
                  <p className="text-xs text-gray-500 mt-0.5 font-medium">{tutor.yearsOfExperience}+ Yrs</p>
                </div>
              </div>

              {/* Price */}
              <div className="mt-5 py-3 px-5 rounded-2xl inline-flex items-center gap-1.5" style={{ background: "linear-gradient(135deg, #eef2ff, #e0e7ff)", border: "1px solid #c7d2fe" }}>
                <IndianRupee size={18} className="text-indigo-600" strokeWidth={2.5} />
                <span className="text-2xl font-bold text-indigo-700">{tutor.price}</span>
                <span className="text-gray-400 text-sm">/ {tutor.priceType === "per_hour" ? "hour" : "month"}</span>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleDemoClick}
                className="book-btn mt-5 w-full py-3.5 rounded-2xl text-white font-semibold text-sm tracking-wide shadow-lg"
                style={{ boxShadow: "0 8px 25px rgba(102,126,234,0.4)" }}
              >
                <span className="flex items-center justify-center gap-2">
                  <Sparkles size={16} />
                  Book Free Demo Class
                </span>
              </button>

              {/* Trust badges */}
              <div className="mt-5 space-y-2 pt-5" style={{ borderTop: "1px dashed #e0e7ff" }}>
                {[
                  { icon: ShieldCheck, text: "Verified Tutor & Secure Platform", color: "text-emerald-500" },
                  { icon: CheckCircle, text: "Demo Class Support Available", color: "text-emerald-500" },
                  { icon: Headphones, text: "Parent Support Team Assistance", color: "text-blue-500" },
                ].map(({ icon: Icon, text, color }) => (
                  <p key={text} className={`flex items-center justify-center gap-2 text-xs text-gray-500 ${color}`}>
                    <Icon size={13} className={color} />
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ══════════════════ RIGHT CONTENT ══════════════════ */}
          <div className="lg:col-span-2 space-y-7">

            {/* ABOUT */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="section-card rounded-3xl p-7 relative overflow-hidden"
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #667eea, #764ba2)" }} />
              <div className="flex items-center gap-3 mb-4">
                <div style={{ width: 36, height: 36, borderRadius: "10px", background: "linear-gradient(135deg, #eef2ff, #e0e7ff)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Award size={18} className="text-indigo-600" />
                </div>
                <h2 className="display-font text-xl font-bold text-gray-800">About Tutor</h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">{tutor.bio}</p>
            </motion.section>

            {/* DETAILS */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="section-card rounded-3xl p-7 relative overflow-hidden"
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #764ba2, #f093fb)" }} />
              <div className="flex items-center gap-3 mb-6">
                <div style={{ width: 36, height: 36, borderRadius: "10px", background: "linear-gradient(135deg, #f5f3ff, #ede9fe)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <GraduationCap size={18} className="text-violet-600" />
                </div>
                <h2 className="display-font text-xl font-bold text-gray-800">Tutor Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {detailItems.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="detail-row flex items-start gap-3 p-2.5 cursor-default transition-colors">
                    <div style={{ width: 30, height: 30, borderRadius: "8px", background: "linear-gradient(135deg, #eef2ff, #e0e7ff)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={14} className="text-indigo-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{label}</p>
                      <p className="text-sm text-gray-700 font-medium truncate">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* WEEKLY AVAILABILITY */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="section-card rounded-3xl p-7 relative overflow-hidden"
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #34d399, #059669)" }} />
              <div className="flex items-center gap-3 mb-5">
                <div style={{ width: 36, height: 36, borderRadius: "10px", background: "linear-gradient(135deg, #ecfdf5, #d1fae5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CalendarDays size={18} className="text-emerald-600" />
                </div>
                <h2 className="display-font text-xl font-bold text-gray-800">Weekly Availability</h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {weekDays.map((day, idx) => {
                  const isAvailable = tutor.availability?.includes(day);
                  return (
                    <motion.div
                      key={day}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.25 + idx * 0.04 }}
                      className={`rounded-2xl py-3 px-2 text-center text-sm font-semibold ${isAvailable ? "day-available" : "day-unavailable"}`}
                    >
                      <div>{day.slice(0, 3)}</div>
                      <div className="text-[10px] font-normal mt-0.5 opacity-80">{isAvailable ? "✓ Available" : "Unavailable"}</div>
                    </motion.div>
                  );
                })}
              </div>

              <p className="text-xs text-gray-400 mt-4 flex items-center gap-1">
                <AlertCircle size={11} />
                Availability subject to change. Book a demo to confirm preferred slots.
              </p>
            </motion.section>
          </div>
        </div>

        {/* ══════════════════ REVIEWS SECTION ══════════════════ */}
        <div className="max-w-6xl mx-auto mt-7 relative z-10">
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="section-card rounded-3xl p-7 relative overflow-hidden"
          >
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #f59e0b, #ef4444, #ec4899)" }} />
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 36, height: 36, borderRadius: "10px", background: "linear-gradient(135deg, #fffbeb, #fef3c7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Star size={18} className="text-amber-500" fill="#F59E0B" />
              </div>
              <h2 className="display-font text-xl font-bold text-gray-800">Parent Reviews</h2>
              {reviews.length > 0 && (
                <span style={{ marginLeft: "auto", fontSize: 12, background: "linear-gradient(135deg, #fef3c7, #fde68a)", color: "#92400e", padding: "2px 10px", borderRadius: "9999px", fontWeight: 600, border: "1px solid #fde68a" }}>
                  {reviews.length} Review{reviews.length > 1 ? "s" : ""}
                </span>
              )}
            </div>

            <AddTutorReview tutorId={tutor._id} />

            {reviewsLoading ? (
              <div className="flex items-center gap-3 py-6 text-gray-400 text-sm">
                <div style={{ width: 18, height: 18, borderRadius: "50%", border: "2px solid #e0e7ff", borderTop: "2px solid #6366f1", animation: "spin 0.8s linear infinite" }} />
                Loading reviews...
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-10">
                <div style={{ fontSize: 40 }}>⭐</div>
                <p className="text-gray-400 text-sm mt-2">No reviews yet. Be the first to review this tutor!</p>
              </div>
            ) : (
              <div className="space-y-4 mt-4">
                {reviews.map((r, idx) => (
                  <motion.div
                    key={r._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="review-card rounded-2xl p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div style={{ position: "relative" }}>
                          <img
                            src={resolveImage(r.parent?.profileImage)}
                            alt={r.parent?.fullName || "Parent"}
                            className="w-10 h-10 rounded-full object-cover"
                            style={{ border: "2px solid #e0e7ff" }}
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-gray-800">{r.parent?.fullName || "Parent"}</p>
                          <p className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString("en-IN")}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            className={i < r.rating ? "text-amber-400" : "text-gray-200"}
                            fill={i < r.rating ? "#fbbf24" : "#e5e7eb"}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-gray-600 text-sm leading-relaxed pl-1 border-l-2 border-indigo-200 pl-3 italic">
                      "{r.comment}"
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.section>
        </div>
      </main>

      {showDemoModal && (
        <DemoRequestModal
          tutorId={tutor._id}
          subjects={tutor.subjects || []}
          onClose={() => setShowDemoModal(false)}
        />
      )}

      <Footer />
    </>
  );
}