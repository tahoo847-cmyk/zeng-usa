const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "";

export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone,
  phoneHref: phone.replace(/[^\d+]/g, ""),
};

export const INDUSTRIES = [
  "Artificial Intelligence & Startups",
  "Technology Companies",
  "Large Enterprises",
  "Cloud Computing Providers",
  "Machine Learning Companies",
  "Research & Development",
  "Other",
];

export const REQUIREMENTS = [
  "AI Data Center Development",
  "GPU Computing Infrastructure",
  "High-Performance Computing",
  "AI & Machine Learning Infrastructure",
  "Power, Cooling & Networking",
  "Scalable Computing Infrastructure",
  "Strategic Partnership",
  "General Inquiry",
];
