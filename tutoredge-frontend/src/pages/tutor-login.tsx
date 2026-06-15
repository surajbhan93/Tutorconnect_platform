
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState } from "react";
import LoginHeader from "@/components/common/LoginHeader";
import AboutUsCTA from "@/components/common/AboutUsCTA";
import { motion } from "framer-motion";
import NavBar from "@/components/navbar/NavBar";
import Footer from "@/components/landing/Footer";
import Button from "@/components/ui/Button";
import PasswordInput from "@/components/ui/PasswordInput";
import apiClient from "@/lib/apiClient";
import { useAuthStore } from "@/stores/useAuthStore";

const TutorLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await apiClient.post("/auth/tutor/login", {
        email,
        password,
      });

      const { user, token } = response.data;

      login(user, token);

      router.push("/tutor/dashboard");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Invalid credentials"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <NavBar />
      <LoginHeader />

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between
                       bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600
                       p-6 md:p-10 text-white rounded-3xl"
          >
            <div
              className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl mb-6"
            >
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/eNSPjIAllFE"
                title="Tutvex Intro"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Tutor Portal 🚀
              </h3>

              <p className="text-sm md:text-base text-indigo-100">
                Manage students, earnings, profile, assignments and grow your tutoring career with Tutvex.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-5">
              {[
                "Verified Tutors",
                "Student Leads",
                "Secure Payments",
              ].map((item) => (
                <span
                  key={item}
                  className="bg-white/15 backdrop-blur px-4 py-1.5 rounded-full text-xs font-medium"
                >
                  ✔ {item}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/20 text-xs md:text-sm text-indigo-100">
              <p>📧 support@tutvex.com</p>
              <p>📞 +91-9305275932</p>
            </div>
          </motion.section>

          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-1">
              Tutor Login
            </h2>

            <p className="text-gray-500 mb-6">
              Access your Tutor Dashboard
            </p>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border-gray-300 py-3 px-4 focus:ring-2 focus:ring-indigo-400"
                  required
                />
              </div>

              <PasswordInput
                label="Password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {error && (
                <div className="bg-red-50 text-red-700 text-sm p-3 rounded-xl text-center">
                  {error}
                </div>
              )}

              <Link
                href="/forgot-password"
                className="text-indigo-600 hover:underline text-sm"
              >
                Forgot Password?
              </Link>

              <Button
                type="submit"
                className="w-full h-12 text-lg rounded-xl"
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>

              <div className="text-center text-sm text-gray-600 pt-2">
                <p>
                  New Tutor?
                  <Link
                    href="/tutor-flow/tutor-registration"
                    className="ml-1 text-indigo-600 font-semibold hover:underline"
                  >
                    Register Here
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>

      <AboutUsCTA />
      <Footer />
    </div>
  );
};

export default TutorLoginPage;

