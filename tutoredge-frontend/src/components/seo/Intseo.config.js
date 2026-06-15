// seo.config.ts
// Central SEO & routing config for all city, location, and location-type pages

export type LocationType = "home-tutor" | "online-tutor" | "maths-tutor" | "science-tutor" | "tutor-job";

export type Country = "uk" | "canada" | "uae" | "singapore" | "australia";

export interface CityConfig {
  slug: string;
  name: string;
  country: Country;
  locationTypes: LocationType[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface CountryConfig {
  slug: Country;
  name: string;
  flag: string;
  defaultCity?: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface LocationTypeConfig {
  slug: LocationType;
  label: string;
  getSeo: (city: string, country: string) => {
    title: string;
    description: string;
    keywords: string[];
  };
}

// ─── Countries ────────────────────────────────────────────────────────────────

export const COUNTRIES: CountryConfig[] = [
  {
    slug: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    defaultCity: "london",
    seo: {
      title: "Best Tutors in the UK | Home & Online Tuition",
      description:
        "Find top-rated home tutors and online tutors across the UK. Expert tuition for GCSE, A-Level, primary and more.",
      keywords: ["tutor uk", "home tutor uk", "online tutor uk", "gcse tutor", "a-level tutor"],
    },
  },
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    defaultCity: "toronto",
    seo: {
      title: "Best Tutors in Canada | Home & Online Tuition",
      description:
        "Connect with expert home tutors and online tutors across Canada. Maths, Science, English and more.",
      keywords: ["tutor canada", "home tutor canada", "online tutor canada", "toronto tutor", "maths tutor canada"],
    },
  },
  {
    slug: "uae",
    name: "UAE",
    flag: "🇦🇪",
    defaultCity: "dubai",
    seo: {
      title: "Best Tutors in UAE | Dubai & Abu Dhabi Tuition",
      description:
        "Find CBSE, IB and online tutors in Dubai, Abu Dhabi and across UAE. Home tuition available.",
      keywords: ["tutor uae", "home tutor uae", "online tutor dubai", "cbse tutor dubai", "tutor abu dhabi"],
    },
  },
  {
    slug: "singapore",
    name: "Singapore",
    flag: "🇸🇬",
    defaultCity: "singapore",
    seo: {
      title: "Best Tutors in Singapore | Home & Online Tuition",
      description:
        "Find qualified home tutors and online tutors in Singapore. Primary, secondary, O-Level and more.",
      keywords: ["home tutor singapore", "online tutor singapore", "maths tutor sg", "primary tutor sg"],
    },
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    defaultCity: "sydney",
    seo: {
      title: "Best Tutors in Australia | Home & Online Tuition",
      description:
        "Connect with expert tutors in Sydney, Melbourne and across Australia. Home tuition and online sessions.",
      keywords: ["home tutor australia", "online tutor au", "sydney tutor", "melbourne tutor", "maths tutor au"],
    },
  },
];

// ─── Location Types ────────────────────────────────────────────────────────────

export const LOCATION_TYPES: LocationTypeConfig[] = [
  {
    slug: "home-tutor",
    label: "Home Tutor",
    getSeo: (city, country) => ({
      title: `Home Tutor in ${city} | Best Private Tutors | ${country}`,
      description: `Hire verified home tutors in ${city}, ${country}. Get personalised one-on-one tuition at your doorstep for all subjects and grades.`,
      keywords: [`home tutor ${city}`, `private tutor ${city}`, `tutor near me ${city}`, `${city} home tuition`],
    }),
  },
  {
    slug: "online-tutor",
    label: "Online Tutor",
    getSeo: (city, country) => ({
      title: `Online Tutor in ${city} | Live 1-on-1 Sessions | ${country}`,
      description: `Find expert online tutors in ${city}, ${country}. Book live, interactive sessions from the comfort of your home.`,
      keywords: [`online tutor ${city}`, `online tuition ${city}`, `virtual tutor ${city}`, `${city} online classes`],
    }),
  },
  {
    slug: "maths-tutor",
    label: "Maths Tutor",
    getSeo: (city, country) => ({
      title: `Maths Tutor in ${city} | Expert Math Tuition | ${country}`,
      description: `Struggling with maths? Find the best maths tutors in ${city}, ${country} for all levels — primary, secondary, and beyond.`,
      keywords: [`maths tutor ${city}`, `math tutor ${city}`, `maths tuition ${city}`, `${city} maths classes`],
    }),
  },
  {
    slug: "science-tutor",
    label: "Science Tutor",
    getSeo: (city, country) => ({
      title: `Science Tutor in ${city} | Physics, Chemistry, Biology | ${country}`,
      description: `Top science tutors in ${city}, ${country} for Physics, Chemistry and Biology. Home and online sessions available.`,
      keywords: [`science tutor ${city}`, `physics tutor ${city}`, `chemistry tutor ${city}`, `biology tutor ${city}`],
    }),
  },
  {
    slug: "tutor-job",
    label: "Tutor Jobs",
    getSeo: (city, country) => ({
      title: `Tutor Jobs in ${city} | Teaching Opportunities | ${country}`,
      description: `Looking for tutoring jobs in ${city}, ${country}? Register now and connect with hundreds of students seeking your expertise.`,
      keywords: [`tutor job ${city}`, `teaching job ${city}`, `tuition job ${city}`, `tutor vacancy ${city}`],
    }),
  },
];

// ─── Cities ───────────────────────────────────────────────────────────────────

export const CITIES: CityConfig[] = [
  // UK
  {
    slug: "london",
    name: "London",
    country: "uk",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "science-tutor", "tutor-job"],
    seo: {
      title: "Tutors in London | Home & Online Tuition | UK",
      description: "Find the best home tutors and online tutors in London. GCSE, A-Level, primary and more. Book today.",
      keywords: ["tutor london", "home tutor london", "online tutor london", "gcse tutor london"],
    },
  },
  {
    slug: "manchester",
    name: "Manchester",
    country: "uk",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Manchester | Home & Online Tuition | UK",
      description: "Top-rated tutors in Manchester for all subjects and levels. Home and online tuition available.",
      keywords: ["tutor manchester", "home tutor manchester", "online tutor manchester"],
    },
  },
  {
    slug: "birmingham",
    name: "Birmingham",
    country: "uk",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Birmingham | Home & Online Tuition | UK",
      description: "Find verified tutors in Birmingham. GCSE, A-Level, and primary tuition at home or online.",
      keywords: ["tutor birmingham", "home tutor birmingham", "maths tutor birmingham"],
    },
  },

  // Canada
  {
    slug: "toronto",
    name: "Toronto",
    country: "canada",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "science-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Toronto | Home & Online Tuition | Canada",
      description: "Find top tutors in Toronto for Maths, Science, English and more. Home visits and online sessions.",
      keywords: ["tutor toronto", "home tutor toronto", "online tutor toronto", "maths tutor toronto"],
    },
  },
  {
    slug: "vancouver",
    name: "Vancouver",
    country: "canada",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Vancouver | Home & Online Tuition | Canada",
      description: "Connect with expert tutors in Vancouver. Home tuition and online sessions for all grades.",
      keywords: ["tutor vancouver", "home tutor vancouver", "online tutor vancouver"],
    },
  },

  // UAE
  {
    slug: "dubai",
    name: "Dubai",
    country: "uae",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "science-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Dubai | Home & Online Tuition | UAE",
      description: "Find CBSE, IB and British curriculum tutors in Dubai. Home visits and online sessions available.",
      keywords: ["tutor dubai", "home tutor dubai", "online tutor dubai", "cbse tutor dubai"],
    },
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    country: "uae",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Abu Dhabi | Home & Online Tuition | UAE",
      description: "Expert tutors in Abu Dhabi for all subjects and curricula. Book a home or online tutor today.",
      keywords: ["tutor abu dhabi", "home tutor abu dhabi", "online tutor abu dhabi"],
    },
  },

  // Singapore
  {
    slug: "singapore",
    name: "Singapore",
    country: "singapore",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "science-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Singapore | Home & Online Tuition",
      description: "Find qualified home tutors and online tutors in Singapore for primary, secondary, O-Level and more.",
      keywords: ["home tutor singapore", "online tutor singapore", "maths tutor singapore", "primary tutor singapore"],
    },
  },

  // Australia
  {
    slug: "sydney",
    name: "Sydney",
    country: "australia",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "science-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Sydney | Home & Online Tuition | Australia",
      description: "Top-rated tutors in Sydney for all subjects and levels. Home tuition and online sessions available.",
      keywords: ["tutor sydney", "home tutor sydney", "online tutor sydney", "maths tutor sydney"],
    },
  },
  {
    slug: "melbourne",
    name: "Melbourne",
    country: "australia",
    locationTypes: ["home-tutor", "online-tutor", "maths-tutor", "tutor-job"],
    seo: {
      title: "Tutors in Melbourne | Home & Online Tuition | Australia",
      description: "Find expert tutors in Melbourne for all ages and subjects. Book home or online tuition today.",
      keywords: ["tutor melbourne", "home tutor melbourne", "online tutor melbourne", "maths tutor melbourne"],
    },
  },
];

// ─── Helper Functions ──────────────────────────────────────────────────────────

/** Get all cities for a given country */
export function getCitiesByCountry(country: Country): CityConfig[] {
  return CITIES.filter((c) => c.country === country);
}

/** Get a city by slug */
export function getCityBySlug(slug: string): CityConfig | undefined {
  return CITIES.find((c) => c.slug === slug);
}

/** Get a country by slug */
export function getCountryBySlug(slug: string): CountryConfig | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

/** Get a location type config by slug */
export function getLocationTypeBySlug(slug: string): LocationTypeConfig | undefined {
  return LOCATION_TYPES.find((lt) => lt.slug === slug);
}

/** Generate all static city params */
export function getAllCityParams(): { city: string }[] {
  return CITIES.map((c) => ({ city: c.slug }));
}

/** Generate all static location params (country-level) */
export function getAllLocationParams(): { location: string }[] {
  return COUNTRIES.map((c) => ({ location: c.slug }));
}

/** Generate all static [location]/[type] params */
export function getAllLocationTypeParams(): { location: string; type: string }[] {
  const params: { location: string; type: string }[] = [];
  for (const city of CITIES) {
    for (const type of city.locationTypes) {
      params.push({ location: city.slug, type });
    }
  }
  return params;
}