// src/components/tutor-flow/TutorRegistration.tsx
import type { NextPage } from 'next';
import { useRouter } from 'next/router';
import type { FormEvent } from 'react';
import { useState } from 'react';
import NavBar from '@/components/navbar/NavBar';
import Footer from '@/components/landing/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import OnboardingStepper from '@/components/tutor-flow/OnboardingStepper';
import apiClient from '../../lib/apiClient';
import TutorIntroVideo from '@/components/tutor-flow/TutorIntroVideo';

import {
  User,
  Mail,
  Lock,
  Phone,
  BookOpen,
  Languages,
  GraduationCap,
  School,
  Clock,
  MapPin,
  ChevronRight,
  Star,
  Users,
  TrendingUp,
  Shield,
} from 'lucide-react';
import toast from 'react-hot-toast';

// ------------ FORM TYPE (UNCHANGED) ------------
type TutorForm = {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  subjects: string;
  classesTaught: string;
  languages: string;
  qualification: string;
  college: string;
  yearsOfExperience: string;
  city: string;
  area: string;
};

const defaultForm: TutorForm = {
  fullName: '',
  email: '',
  password: '',
  phone: '',
  subjects: '',
  classesTaught: '',
  languages: '',
  qualification: '',
  college: '',
  yearsOfExperience: '0',
  city: '',
  area: '',
};

// Field groups for stepped visual sections
const fieldGroups = [
  {
    title: 'Personal Details',
    color: 'from-blue-500 to-cyan-500',
    icon: <User size={16} />,
    fields: [
      { key: 'fullName', label: 'Full Name', icon: <User size={16} />, placeholder: 'Rajesh Kumar' },
      { key: 'email', label: 'Email Address', icon: <Mail size={16} />, placeholder: 'rajesh@example.com' },
      { key: 'password', label: 'Password', icon: <Lock size={16} />, placeholder: '••••••••' },
      { key: 'phone', label: 'Phone Number', icon: <Phone size={16} />, placeholder: '9876543210' },
    ],
  },
  {
    title: 'Location',
    color: 'from-violet-500 to-purple-500',
    icon: <MapPin size={16} />,
    fields: [
      { key: 'city', label: 'City', icon: <MapPin size={16} />, placeholder: 'Prayagraj' },
      { key: 'area', label: 'Area / Locality', icon: <MapPin size={16} />, placeholder: 'Civil Lines' },
    ],
  },
  {
    title: 'Teaching Info',
    color: 'from-amber-500 to-orange-500',
    icon: <BookOpen size={16} />,
    fields: [
      { key: 'subjects', label: 'Subjects (comma-separated)', icon: <BookOpen size={16} />, placeholder: 'Maths, Physics, Chemistry' },
      { key: 'languages', label: 'Languages (comma-separated)', icon: <Languages size={16} />, placeholder: 'Hindi, English' },
      { key: 'classesTaught', label: 'Classes Taught', icon: <BookOpen size={16} />, placeholder: '9, 10, 11, 12' },
    ],
  },
  {
    title: 'Qualifications',
    color: 'from-emerald-500 to-teal-500',
    icon: <GraduationCap size={16} />,
    fields: [
      { key: 'qualification', label: 'Qualification', icon: <GraduationCap size={16} />, placeholder: 'B.Tech / M.Sc / B.Ed' },
      { key: 'college', label: 'College / University', icon: <School size={16} />, placeholder: 'Allahabad University' },
      { key: 'yearsOfExperience', label: 'Years of Experience', icon: <Clock size={16} />, placeholder: '3' },
    ],
  },
];

const benefits = [
  { icon: <Users size={22} />, title: 'Reach 10,000+ Students', desc: 'Connect with learners across India actively looking for tutors.' },
  { icon: <TrendingUp size={22} />, title: 'Grow Your Income', desc: 'Set your own rates. Top tutors earn ₹50,000+ per month.' },
  { icon: <Star size={22} />, title: 'Build Your Reputation', desc: 'Get reviews, ratings, and a public profile that earns trust.' },
  { icon: <Shield size={22} />, title: 'Safe & Verified Platform', desc: 'Every student is verified. Teach in a secure environment.' },
];

const TutorRegistration: NextPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<TutorForm>(defaultForm);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // ---- ALL API LOGIC UNCHANGED ----
  const getInputType = (key: keyof TutorForm): string => {
    if (key === 'password') return 'password';
    if (key === 'email') return 'email';
    if (key === 'yearsOfExperience') return 'number';
    return 'text';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const apiPayload = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      qualification: formData.qualification,
      college: formData.college,
      subjects: formData.subjects.split(',').map(s => s.trim()),
      languages: formData.languages.split(',').map(s => s.trim()),
      classesTaught: formData.classesTaught.split(',').map(s => s.trim()),
      yearsOfExperience: parseInt(formData.yearsOfExperience, 10) || 0,
      location: {
        city: formData.city,
        area: formData.area,
        country: 'India',
        coordinates: {
          type: 'Point',
          coordinates: [78.9629, 20.5937],
        },
      },
    };

    try {
      await apiClient.post('/auth/tutor/signup', apiPayload);
      const otpRes = await apiClient.post('/otp/send', { phone: formData.phone });
      const otp = otpRes.data.otp;
      toast.success('OTP generated (temporary)');
      router.push(`/tutor-flow/verify-phone?phone=${formData.phone}&otp=${otp}`);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Registration failed. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <NavBar />

      <div className="min-h-screen bg-[#f8f7ff] font-['Outfit',sans-serif]">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Fraunces:ital,wght@0,300;0,700;1,300&display=swap');

          .tutvex-hero {
            background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
            position: relative;
            overflow: hidden;
          }
          .tutvex-hero::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -20%;
            width: 600px;
            height: 600px;
            background: radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%);
            border-radius: 50%;
            animation: pulse-glow 6s ease-in-out infinite;
          }
          .tutvex-hero::after {
            content: '';
            position: absolute;
            bottom: -30%;
            right: -10%;
            width: 500px;
            height: 500px;
            background: radial-gradient(circle, rgba(167,139,250,0.25) 0%, transparent 70%);
            border-radius: 50%;
            animation: pulse-glow 8s ease-in-out infinite reverse;
          }
          @keyframes pulse-glow {
            0%, 100% { transform: scale(1); opacity: 0.7; }
            50% { transform: scale(1.15); opacity: 1; }
          }
          .grid-dots {
            background-image: radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px);
            background-size: 32px 32px;
          }
          .input-field {
            width: 100%;
            padding: 0.7rem 0.875rem 0.7rem 2.75rem;
            background: #f8f7ff;
            border: 1.5px solid #e5e4f0;
            border-radius: 10px;
            font-size: 0.9rem;
            color: #1a1730;
            transition: all 0.2s ease;
            font-family: 'Outfit', sans-serif;
            outline: none;
          }
          .input-field:focus {
            border-color: #6366f1;
            background: #fff;
            box-shadow: 0 0 0 3px rgba(99,102,241,0.12);
          }
          .input-field::placeholder { color: #b0adc4; }
          .section-card {
            background: #fff;
            border-radius: 16px;
            border: 1.5px solid #eeecfb;
            overflow: hidden;
          }
          .section-header {
            padding: 0.875rem 1.25rem;
            display: flex;
            align-items: center;
            gap: 0.6rem;
            font-weight: 600;
            font-size: 0.82rem;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: white;
          }
          .submit-btn {
            width: 100%;
            padding: 0.95rem;
            background: linear-gradient(135deg, #4f46e5, #7c3aed);
            color: white;
            border: none;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 700;
            font-family: 'Outfit', sans-serif;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            transition: all 0.25s ease;
            letter-spacing: 0.02em;
            box-shadow: 0 4px 20px rgba(99,102,241,0.35);
          }
          .submit-btn:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 8px 28px rgba(99,102,241,0.45);
          }
          .submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
          .benefit-card {
            background: white;
            border-radius: 14px;
            padding: 1.5rem;
            border: 1.5px solid #eeecfb;
            transition: all 0.25s ease;
            display: flex;
            gap: 1rem;
            align-items: flex-start;
          }
          .benefit-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 32px rgba(99,102,241,0.1);
            border-color: #c7d2fe;
          }
          .benefit-icon {
            width: 46px;
            height: 46px;
            border-radius: 12px;
            background: linear-gradient(135deg, #eef2ff, #f0fdf4);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #4f46e5;
            flex-shrink: 0;
          }
          .floating-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: rgba(255,255,255,0.12);
            border: 1px solid rgba(255,255,255,0.2);
            border-radius: 100px;
            padding: 0.35rem 0.9rem;
            font-size: 0.8rem;
            color: rgba(255,255,255,0.9);
            backdrop-filter: blur(8px);
          }
          .stat-pill {
            background: rgba(255,255,255,0.1);
            border: 1px solid rgba(255,255,255,0.18);
            border-radius: 12px;
            padding: 0.75rem 1.25rem;
            text-align: center;
            backdrop-filter: blur(8px);
          }
          .label-text {
            font-size: 0.78rem;
            font-weight: 600;
            color: #6b6894;
            letter-spacing: 0.02em;
            margin-bottom: 0.35rem;
            display: block;
          }
          .input-wrapper {
            position: relative;
          }
          .input-icon {
            position: absolute;
            left: 0.875rem;
            top: 50%;
            transform: translateY(-50%);
            color: #9b98b8;
            display: flex;
            align-items: center;
            pointer-events: none;
            transition: color 0.2s;
          }
        `}</style>

        {/* ─── HERO ─── */}
        <div className="tutvex-hero grid-dots">
          <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 md:py-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="mb-5 flex justify-center">
                <span className="floating-tag">
                  <Star size={12} fill="currentColor" />
                  Join 5,000+ Expert Tutors
                </span>
              </div>

              <h1
                className="text-4xl md:text-6xl font-black text-white leading-tight"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Teach on{' '}
                <span
                  style={{
                    background: 'linear-gradient(90deg, #a78bfa, #60a5fa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Tutvex
                </span>
              </h1>

              <p className="mt-4 text-base md:text-lg text-indigo-200 max-w-xl mx-auto font-light leading-relaxed">
                India's fastest-growing tutoring platform. Register in minutes, start teaching today.
              </p>

              {/* Stats */}
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                {[
                  { value: '10K+', label: 'Active Students' },
                  { value: '₹50K', label: 'Avg Monthly Earning' },
                  { value: '4.9★', label: 'Tutor Rating' },
                ].map(s => (
                  <div key={s.label} className="stat-pill">
                    <div className="text-xl font-bold text-white">{s.value}</div>
                    <div className="text-xs text-indigo-300 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stepper */}
        <div className="bg-white border-b border-gray-100 px-4 py-4 shadow-sm">
          <div className="mx-auto max-w-5xl">
            <OnboardingStepper currentStep={1} />
          </div>
        </div>

        {/* ─── MAIN CONTENT ─── */}
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">

            {/* LEFT — Video + Benefits */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-2xl overflow-hidden shadow-lg border border-indigo-100"
              >
                <TutorIntroVideo />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="flex flex-col gap-3"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 pl-1">
                  Why Tutvex?
                </p>
                {benefits.map((b, i) => (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="benefit-card"
                  >
                    <div className="benefit-icon">{b.icon}</div>
                    <div>
                      <div className="font-semibold text-sm text-gray-800">{b.title}</div>
                      <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{b.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* RIGHT — Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-3"
            >
              <div className="mb-6">
                <h2
                  className="text-2xl font-bold text-gray-900"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  Create Your Tutor Account
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Fill in the details below — it takes less than 3 minutes.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {fieldGroups.map((group, gi) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + gi * 0.1 }}
                    className="section-card"
                  >
                    {/* Section header */}
                    <div
                      className="section-header"
                      style={{ background: `linear-gradient(135deg, ${group.color.replace('from-', '').replace(' to-', ', ')})` }}
                    >
                      {group.icon}
                      {group.title}
                    </div>

                    {/* Fields */}
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {group.fields.map(({ key, label, icon, placeholder }) => (
                        <div
                          key={key}
                          className={
                            // Full-width for some fields
                            key === 'subjects' || key === 'classesTaught' || key === 'languages'
                              ? 'sm:col-span-2'
                              : ''
                          }
                        >
                          <label className="label-text">{label}</label>
                          <div className="input-wrapper">
                            <span
                              className="input-icon"
                              style={{
                                color: focusedField === key ? '#6366f1' : '#9b98b8',
                              }}
                            >
                              {icon}
                            </span>
                            <input
                              name={key}
                              type={getInputType(key as keyof TutorForm)}
                              value={formData[key as keyof TutorForm]}
                              placeholder={placeholder}
                              onFocus={() => setFocusedField(key)}
                              onBlur={() => setFocusedField(null)}
                              onChange={e => {
                                let value = e.target.value;
                                if (key === 'phone') {
                                  value = value.replace(/\D/g, '').slice(0, 10);
                                }
                                setFormData(prev => ({
                                  ...prev,
                                  [key as keyof TutorForm]: value,
                                }));
                              }}
                              className="input-field"
                              required
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {/* Terms note */}
                <p className="text-xs text-gray-400 text-center px-4">
                  By registering, you agree to Tutvex's{' '}
                  <span className="text-indigo-500 cursor-pointer hover:underline">Terms of Service</span>{' '}
                  and{' '}
                  <span className="text-indigo-500 cursor-pointer hover:underline">Privacy Policy</span>.
                </p>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileTap={{ scale: 0.98 }}
                  className="submit-btn"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8z"
                        />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Continue to Verify Phone
                      <ChevronRight size={18} />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default TutorRegistration;