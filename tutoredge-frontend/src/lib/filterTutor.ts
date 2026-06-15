// lib/filterTutor.ts

export interface TutorFilters {
  subject: string;
  price: number;
  classLevel: string;
  board: string;
  location: string;
  priceType: "per_hour" | "per_month";  // 👈 ADD THIS
}

const normalize = (v?: unknown) => {
  if (typeof v !== "string") return "";
  return v.toLowerCase().trim().replace(/s$/, "");
};


export const filterTutors = (
  tutors: any[],
  filters: TutorFilters
) => {
  let result = [...tutors];

  /* SUBJECT */
  if (filters.subject) {
    const sub = normalize(filters.subject);
    result = result.filter((t) =>
      Array.isArray(t.subjects)
        ? t.subjects.some(
            (s: string) => normalize(s) === sub
          )
        : false
    );
  }

  /* PRICE */
  result = result.filter(
    (t) => typeof t.price === "number" && t.price <= filters.price
  );

  /* CLASS */
  if (filters.classLevel) {
    result = result.filter((t) =>
      Array.isArray(t.classesTaught)
        ? t.classesTaught.includes(filters.classLevel)
        : true
    );
  }

  /* BOARD */
  if (filters.board) {
    result = result.filter(
      (t) =>
        t.board &&
        normalize(t.board) === normalize(filters.board)
    );
  }

  /* LOCATION */
 if (filters.location) {
  const loc = normalize(filters.location);

  result = result.filter((t) => {
    if (!t.location) return false;

    const city = normalize(t.location.city);
    const area = normalize(t.location.area);

    return city.includes(loc) || area.includes(loc);
  });
}

  return result;
};
