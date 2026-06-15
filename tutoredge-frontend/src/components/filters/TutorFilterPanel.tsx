import React, { useEffect, useRef, useState } from "react";
import { Search, ChevronDown, MapPin, X, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { SUBJECTS, CLASSES, BOARDS } from "@/lib/TutorFilterPanel";
import type { TutorFilters } from "@/lib/filterTutor";

interface Props {
  filters: TutorFilters;
  onChange: (filters: TutorFilters) => void;
}

/* ── Reusable label ── */
function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-bold tracking-widest uppercase mb-2"
      style={{ color: "rgba(245,180,60,0.7)" }}>
      {children}
    </p>
  );
}

/* ── Shared input styles ── */
const inputBase: React.CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "white",
  borderRadius: 12,
  fontSize: 13,
  width: "100%",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

const inputFocusStyle = {
  borderColor: "rgba(245,180,60,0.5)",
  boxShadow: "0 0 0 3px rgba(245,180,60,0.08)",
};

function DarkSelect({
  value,
  onChange,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...inputBase,
          padding: "10px 36px 10px 14px",
          appearance: "none",
          WebkitAppearance: "none",
          cursor: "pointer",
          ...(focused ? inputFocusStyle : {}),
        }}
      >
        {children}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: "rgba(255,255,255,0.3)" }}
      />
    </div>
  );
}

/* ── Active filter count badge ── */
function ActiveCount({ count }: { count: number }) {
  if (!count) return null;
  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-black"
      style={{ background: "linear-gradient(135deg,#f5b43c,#e8920a)", color: "#080810" }}
    >
      {count}
    </motion.span>
  );
}

const TutorFilterPanel: React.FC<Props> = ({ filters, onChange }) => {
  const [subjectOpen, setSubjectOpen] = useState(false);
  const [subjectSearch, setSubjectSearch] = useState("");
  const [expanded, setExpanded] = useState(true);
  const subjectRef = useRef<HTMLDivElement>(null);

  const filteredSubjects = SUBJECTS.filter((s) =>
    s.toLowerCase().includes(subjectSearch.toLowerCase())
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (subjectRef.current && !subjectRef.current.contains(e.target as Node))
        setSubjectOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const activeCount = [
    filters.subject,
    filters.classLevel,
    filters.board,
    filters.location,
    filters.price < 12000,
  ].filter(Boolean).length;

  const resetAll = () =>
  onChange({
    subject: "",
    classLevel: "",
    board: "",
    location: "",
    price: 12000,
    priceType: "per_month",
  });

  const pricePercent = ((filters.price - 500) / (12000 - 500)) * 100;

  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #14141e 0%, #0f0f18 100%)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
      }}
    >
      {/* ── Subtle top glow ── */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(245,180,60,0.4), transparent)",
        }}
      />

      {/* ── Header row ── */}
      <button
        type="button"
        onClick={() => setExpanded((p) => !p)}
        className="w-full flex items-center justify-between px-6 py-4 text-left"
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(245,180,60,0.12)" }}
          >
            <SlidersHorizontal size={14} className="text-amber-400" />
          </div>
          <span className="text-sm font-bold text-white">
            Filters
          </span>
          <AnimatePresence>
            <ActiveCount count={activeCount} />
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <motion.button
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              type="button"
              onClick={(e) => { e.stopPropagation(); resetAll(); }}
              className="flex items-center gap-1 text-[11px] font-semibold px-3 py-1 rounded-full transition-all"
              style={{
                background: "rgba(245,80,60,0.1)",
                border: "1px solid rgba(245,80,60,0.2)",
                color: "#f97060",
              }}
            >
              <X size={11} />
              Reset
            </motion.button>
          )}
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={16} style={{ color: "rgba(255,255,255,0.3)" }} />
          </motion.div>
        </div>
      </button>

      {/* ── Divider ── */}
      <div
        className="mx-6"
        style={{ height: 1, background: "rgba(255,255,255,0.05)" }}
      />

      {/* ── Collapsible body ── */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-6 pt-5 pb-6 grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* ─── SUBJECT ─────────────────── */}
              <div ref={subjectRef} className="relative">
                <FieldLabel>Subject</FieldLabel>
                <button
                  type="button"
                  onClick={() => setSubjectOpen((p) => !p)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all"
                  style={{
                    ...inputBase,
                    textAlign: "left",
                    padding: "10px 14px",
                    ...(subjectOpen ? inputFocusStyle : {}),
                  }}
                >
                  <span style={{ color: filters.subject ? "white" : "rgba(255,255,255,0.25)" }}>
                    {filters.subject || "Select subject"}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {filters.subject && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onChange({ ...filters, subject: "" });
                        }}
                        className="w-4 h-4 rounded-full flex items-center justify-center cursor-pointer"
                        style={{ background: "rgba(255,255,255,0.1)" }}
                      >
                        <X size={9} style={{ color: "rgba(255,255,255,0.6)" }} />
                      </motion.div>
                    )}
                    <motion.div animate={{ rotate: subjectOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={14} style={{ color: "rgba(255,255,255,0.3)" }} />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence>
                  {subjectOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute z-[200] mt-2 w-full rounded-2xl overflow-hidden"
                      style={{
                        background: "#1a1a26",
                        border: "1px solid rgba(255,255,255,0.1)",
                        boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
                      }}
                    >
                      {/* Search inside dropdown */}
                      <div
                        className="flex items-center gap-2 px-3 py-2.5"
                        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
                      >
                        <Search size={13} style={{ color: "rgba(245,180,60,0.6)" }} />
                        <input
                          value={subjectSearch}
                          onChange={(e) => setSubjectSearch(e.target.value)}
                          placeholder="Search subject…"
                          className="w-full text-sm bg-transparent outline-none placeholder-gray-600"
                          style={{ color: "white" }}
                          autoFocus
                        />
                      </div>

                      <div className="max-h-52 overflow-y-auto">
                        {filteredSubjects.length === 0 ? (
                          <p className="text-center text-xs text-gray-600 py-5">No subjects found</p>
                        ) : (
                          filteredSubjects.map((sub) => (
                            <button
                              key={sub}
                              onClick={() => {
                                onChange({ ...filters, subject: sub });
                                setSubjectOpen(false);
                                setSubjectSearch("");
                              }}
                              className="w-full text-left px-4 py-2.5 text-sm transition-all flex items-center justify-between group"
                              style={{ color: filters.subject === sub ? "#f5b43c" : "rgba(255,255,255,0.65)" }}
                              onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.background = "rgba(245,180,60,0.07)";
                              }}
                              onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.background = "transparent";
                              }}
                            >
                              {sub}
                              {filters.subject === sub && (
                                <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              )}
                            </button>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ─── CLASS ─────────────────── */}
              <div>
                <FieldLabel>Class</FieldLabel>
                <DarkSelect
                  value={filters.classLevel}
                  onChange={(v) => onChange({ ...filters, classLevel: v })}
                >
                  <option value="" style={{ background: "#1a1a26" }}>All Classes</option>
                  {CLASSES.map((cls) => (
                    <option key={cls} value={cls} style={{ background: "#1a1a26" }}>
                      {cls}
                    </option>
                  ))}
                </DarkSelect>
              </div>

              {/* ─── BOARD ─────────────────── */}
          {false && (
  <div>
    <FieldLabel>Board</FieldLabel>
    <DarkSelect
      value={filters.board}
      onChange={(v) => onChange({ ...filters, board: v })}
    >
      <option value="">All Boards</option>
      {BOARDS.map((board) => (
        <option key={board} value={board}>
          {board}
        </option>
      ))}
    </DarkSelect>
  </div>
)}
              {/* ─── LOCATION ─────────────────── */}
              <div>
                <FieldLabel>Location</FieldLabel>
                <LocationInput
                  value={filters.location}
                  onChange={(v) => onChange({ ...filters, location: v })}
                />
              </div>

              {/* ─── PRICE ─────────────────── */}
              <div className="md:col-span-2">
                <FieldLabel>
                  <span className="flex items-center gap-1">
                    Max Budget
                    <span
                      className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-black"
                      style={{
                        background: "linear-gradient(135deg, rgba(245,180,60,0.2), rgba(245,100,40,0.15))",
                        color: "#f5b43c",
                        border: "1px solid rgba(245,180,60,0.2)",
                      }}
                    >
                      ₹{filters.price.toLocaleString("en-IN")}
                      {filters.priceType === "per_hour" ? "/hr" : "/mo"}
                    </span>
                  </span>
                </FieldLabel>

                <div className="relative mt-1">
                  {/* Track background */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1.5 rounded-full pointer-events-none"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  />
                  {/* Filled track */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 left-0 h-1.5 rounded-full pointer-events-none"
                    style={{
                      width: `${pricePercent}%`,
                      background: "linear-gradient(90deg, #f5b43c, #e8920a)",
                      boxShadow: "0 0 8px rgba(245,180,60,0.4)",
                    }}
                  />
                  <input
                    type="range"
                    min={500}
                    max={12000}
                    step={500}
                    value={filters.price}
                    onChange={(e) => onChange({ ...filters, price: Number(e.target.value) })}
                    className="relative w-full cursor-pointer"
                    style={{
                      appearance: "none",
                      WebkitAppearance: "none",
                      background: "transparent",
                      height: 20,
                    }}
                  />
                </div>

                {/* Range labels */}
                <div className="flex justify-between mt-1.5">
                  <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>₹500</span>
                  <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>₹12,000</span>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Custom range thumb styles ── */}
      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f5b43c, #e8920a);
          box-shadow: 0 0 0 3px rgba(245, 180, 60, 0.2), 0 2px 8px rgba(0, 0, 0, 0.6);
          cursor: pointer;
          transition: box-shadow 0.2s;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          box-shadow: 0 0 0 5px rgba(245, 180, 60, 0.25), 0 2px 12px rgba(0, 0, 0, 0.6);
        }
        input[type="range"]::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border: none;
          border-radius: 50%;
          background: linear-gradient(135deg, #f5b43c, #e8920a);
          box-shadow: 0 0 0 3px rgba(245, 180, 60, 0.2);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

/* ── Location input sub-component ── */
function LocationInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative">
      <MapPin
        size={14}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: focused ? "rgba(245,180,60,0.7)" : "rgba(255,255,255,0.2)" }}
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="City / Area"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: `1px solid ${focused ? "rgba(245,180,60,0.5)" : "rgba(255,255,255,0.08)"}`,
          boxShadow: focused ? "0 0 0 3px rgba(245,180,60,0.08)" : "none",
          color: "white",
          borderRadius: 12,
          fontSize: 13,
          width: "100%",
          outline: "none",
          padding: "10px 14px 10px 36px",
          transition: "border-color 0.2s, box-shadow 0.2s",
        }}
        className="placeholder-gray-700"
      />
      {value && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          type="button"
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.1)" }}
        >
          <X size={9} style={{ color: "rgba(255,255,255,0.6)" }} />
        </motion.button>
      )}
    </div>
  );
}

export default TutorFilterPanel;