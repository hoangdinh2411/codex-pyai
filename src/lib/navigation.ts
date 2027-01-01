export interface NavItem {
  label: string;
  href: string;
  number?: string;
}

export interface NavSection {
  title: string;
  icon: "modules" | "resources" | "about" | "exam" | "exercises";
  items: NavItem[];
}

export const MODULE_NAV: NavItem[] = [
  { number: "01", label: "Hello, World", href: "/modules/01" },
  { number: "02", label: "Python Essentials", href: "/modules/02" },
  { number: "03", label: "OOP: Fundamentals", href: "/modules/03" },
  { number: "04", label: "OOP: Advanced", href: "/modules/04" },
  { number: "05", label: "Works on My Machine", href: "/modules/05" },
  { number: "06", label: "Data: Exploration", href: "/modules/06" },
  { number: "07", label: "Data: Quality", href: "/modules/07" },
  { number: "08", label: "Data: Visualization", href: "/modules/08" },
  { number: "09", label: "ML: Theory", href: "/modules/09" },
  { number: "10", label: "ML: Practice", href: "/modules/10" },
  { number: "11", label: "ML: Deployment", href: "/modules/11" },
  { number: "12", label: "The Final Commit", href: "/modules/12" },
];

export const RESOURCE_NAV: NavItem[] = [
  { label: "Software", href: "/resources/software" },
  { label: "Problems and Fixes", href: "/resources/problems" },
  { label: "Back Into Your Project", href: "/resources/back-into-your-project" },
  { label: "Documentation", href: "/resources/documentation" },
  { label: "Videos", href: "/resources/videos" },
  { label: "LinkedIn Learning", href: "/resources/linkedin-learning" },
  { label: "Visual Maps", href: "/resources/visual-maps" },
];

export const ABOUT_NAV: NavItem[] = [
  { label: "Course Plan", href: "/about/course-plan" },
  { label: "Schedule", href: "/about/schedule" },
  { label: "FAQ", href: "/about/faq" },
];

export const EXAM_NAV: NavItem[] = [
  { label: "The Digital Exam", href: "/examination/exam" },
  { label: "The Project", href: "/examination/project" },
  { label: "The Project (Swedish)", href: "/examination/project-sv" },
];

export const EXERCISE_NAV: NavItem[] = MODULE_NAV.slice(0, 11).map((m) => ({
  number: m.number,
  label: m.label,
  href: `/exercises/${m.number}`,
}));

export const NAV_SECTIONS: NavSection[] = [
  { title: "Modules", icon: "modules", items: MODULE_NAV },
  { title: "Resources", icon: "resources", items: RESOURCE_NAV },
  { title: "About the Course", icon: "about", items: ABOUT_NAV },
  { title: "Examinations", icon: "exam", items: EXAM_NAV },
  { title: "Exercises", icon: "exercises", items: EXERCISE_NAV },
];

export function getModuleMeta(id: string): {
  id: string;
  title: string;
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
} | null {
  const idx = MODULE_NAV.findIndex((m) => m.number === id);
  if (idx === -1) return null;
  const current = MODULE_NAV[idx];
  const prev =
    idx === 0
      ? { href: "/", label: "Course Overview" }
      : {
          href: MODULE_NAV[idx - 1].href,
          label: `${MODULE_NAV[idx - 1].number} ${MODULE_NAV[idx - 1].label}`,
        };
  const next =
    idx < MODULE_NAV.length - 1
      ? {
          href: MODULE_NAV[idx + 1].href,
          label: `${MODULE_NAV[idx + 1].number} ${MODULE_NAV[idx + 1].label}`,
        }
      : undefined;
  return {
    id: current.number!,
    title: current.label,
    prev,
    next,
  };
}
