


import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import apiClient from "@/lib/apiClient";
import AdminDashboardLayout from "@/components/admin-dashboard/AdminDashboardLayout";
import {
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
} from "lucide-react";

export default function AdminTutorsPage() {
  const [tutors, setTutors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const router = useRouter();
const [city, setCity] = useState("");
  useEffect(() => {
    fetchTutors();
  }, []);

  const fetchTutors = async () => {
    try {
      const res = await apiClient.get("/admin_dashboard/tutors?page=1&limit=1500");
      setTutors(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch tutors", err);
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- COUNTS -------------------- */
  const stats = useMemo(() => {
    return {
      total: tutors.length,
      approved: tutors.filter(t => t.status === "approved").length,
      rejected: tutors.filter(t => t.status === "rejected").length,
      pending: tutors.filter(
        t => t.status !== "approved" && t.status !== "rejected"
      ).length,
    };
  }, [tutors]);

  /* -------------------- DYNAMIC CITIES -------------------- */
const cities = useMemo(() => {
  const normalizeCity = (city: any) => {
    if (!city) return null;

    const c = city.toLowerCase().trim();

    if (
      c.includes("allahabad") ||
      c.includes("allhabad") ||
      c.includes("allahabaad") ||
      c.includes("prayagraj") ||
      c.includes("pryagraj")
    ) return "prayagraj";

    if (c.includes("delhi")) return "delhi";
    if (c.includes("noida")) return "noida";

    return c;
  };

  const cleaned = tutors
    .map(t => normalizeCity(t.location?.city))
    .filter((c): c is string => Boolean(c)); // 🔥 IMPORTANT FIX

  return Array.from(new Set(cleaned)).sort((a, b) =>
  a.localeCompare(b)
);
}, [tutors]);
  /* -------------------- SEARCH -------------------- */
const filteredTutors = useMemo(() => {
  const q = search.toLowerCase();

  // 🔥 CITY NORMALIZER (clean + fix spelling issues)
  const normalizeCity = (city: string) => {
    if (!city) return "";

    const c = city.toLowerCase().trim();

    // Allahabad variations → Prayagraj
    if (
      c.includes("allahabad") ||
      c.includes("allhabad") ||
      c.includes("allahabaad") ||
      c.includes("prayagraj")
    ) return "prayagraj";

    // Delhi variations
    if (c.includes("delhi")) return "delhi";

    // Noida variations
    if (c.includes("noida")) return "noida";

    return c;
  };

  return tutors.filter(t => {
    const tutorCity = normalizeCity(t.location?.city);

    return (
      t.status === "approved" &&

      // 🔥 CITY FILTER
      (!city || tutorCity === city) &&

      // 🔍 SEARCH (name + email + location)
      (
        t.fullName?.toLowerCase().includes(q) ||
        t.email?.toLowerCase().includes(q) ||
        tutorCity.includes(q)
      )
    );
  });
}, [search, tutors, city]);
  if (loading) {
    return (
      <AdminDashboardLayout>
        <div className="p-6 text-gray-500">Loading tutors...</div>
      </AdminDashboardLayout>
    );
  }

  return (
    <AdminDashboardLayout>
      <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold">Tutors Management</h1>
          <p className="text-gray-600 text-sm">
            View and manage all registered tutors
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Tutors" value={stats.total} />
          <StatCard
            title="Approved"
            value={stats.approved}
            icon={CheckCircle}
            color="green"
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            icon={Clock}
            color="yellow"
          />
          <StatCard
            title="Rejected"
            value={stats.rejected}
            icon={XCircle}
            color="red"
          />
        </div>

        {/* Search */}
<div className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row gap-3 items-center">
  <div className="flex items-center gap-3 w-full">
    <Search className="text-gray-400" size={20} />
    <input
      type="text"
      placeholder="Search by name, email..."
      value={search}
      onChange={e => setSearch(e.target.value)}
      className="w-full outline-none text-sm"
    />
  </div>

  {/* 🔥 CITY DROPDOWN */}
  <select
    value={city}
    onChange={(e) => setCity(e.target.value)}
    className="border px-3 py-2 rounded text-sm"
  >
    <option value="">All Cities</option>
 {cities.map((c, i) => (
  <option key={i} value={c || ""}>
    {(c || "").charAt(0).toUpperCase() + (c || "").slice(1)}
  </option>
))}
  </select>
</div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Location</th> {/* 👈 yaha add */}
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Profile</th> {/* 👈 NEW */}
                <th className="text-center px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTutors.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-6 text-gray-500"
                  >
                    No tutors found
                  </td>
                </tr>
              )}

              {filteredTutors.map(tutor => (
                <tr
                  key={tutor._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-4 py-3 font-medium">
                    {tutor.fullName}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {tutor.email}
                  </td>
                   {/* 👇 NEW LOCATION COLUMN */}
          <td className="px-4 py-3 text-gray-600">
            {[
  tutor.location?.area,
  tutor.location?.city,
  tutor.location?.state
]
              .filter(Boolean)
              .join(", ")}
          </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={tutor.status} />
                  </td>
                  <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      tutor.isProfileComplete
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {tutor.isProfileComplete ? "COMPLETE" : "INCOMPLETE"}
                  </span>
                </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() =>
                        router.push(
                          `/admin/users/tutors/${tutor._id}`
                        )
                      }
                      className="inline-flex items-center gap-2 text-indigo-600 hover:underline"
                    >
                      <Eye size={16} /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminDashboardLayout>
  );
}

/* -------------------- COMPONENTS -------------------- */

function StatCard({
  title,
  value,
  icon: Icon,
  color = "blue",
}: any) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
      {Icon && (
        <div
          className={`p-3 rounded-full bg-${color}-100 text-${color}-600`}
        >
          <Icon size={22} />
        </div>
      )}
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: any = {
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    pending: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${
        map[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status?.toUpperCase() || "PENDING"}
    </span>
  );
}
