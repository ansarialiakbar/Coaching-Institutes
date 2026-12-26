export type CourseCategorySlug =
  | "boards"
  | "government-exams"
  | "competitive-exams";

export interface CourseProgram {
  id: string;
  name: string;
  target: string;
  duration: string;
  subjects: string;
  batchMode: string;
}

export interface BatchTiming {
  batchName: string;
  days: string;
  time: string;
  startDate: string;
  seatsNote: string;
}

export interface CourseCategory {
  slug: CourseCategorySlug;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  whoItsFor: string;
  highlights: string[];
  programs: CourseProgram[];
  batches: BatchTiming[];
  feeNote: string;
  seoTitle: string;
  seoDescription: string;
}

export interface StudentResult {
  id: string;
  name: string;
  exam: string;
  achievement: string;
  year: string;
  category: CourseCategorySlug;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  subject: string;
  qualification: string;
  experience: string;
  image: string;
  imageAlt: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  relation: string;
  category: CourseCategorySlug;
}

export interface NoticeItem {
  id: string;
  date: string;
  type: "New Batch" | "Test Date" | "Admission";
  title: string;
  detail: string;
  category: CourseCategorySlug | "all";
}

/**
 * Single switch to turn demo mode on or off.
 *
 * When true:
 * - Adds `noindex, nofollow` metadata on every page
 * - Sets robots.txt to `Disallow: /`
 * - Disables LocalBusiness / EducationalOrganization JSON-LD schema
 * - Shows subtle demo notice banners and demo-data labels
 *
 * To go live for a real client, set `NEXT_PUBLIC_DEMO_MODE=false` in Vercel
 * environment variables OR change the default below to `false`.
 */
export const isDemoMode =
  process.env.NEXT_PUBLIC_DEMO_MODE === undefined
    ? true
    : process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

export const instituteData = {
  isDemoMode,
  name: "Star Academy",
  tagline: "Focused classroom coaching for Boards, Government, and Competitive Exams.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://star-academy-demo.vercel.app",
  establishedYear: "2014",
  hero: {
    headline: "Steady preparation for exams that shape a student's future.",
    subheadline:
      "Structured classroom batches, experienced subject teachers, and regular mock tests for Classes 9–12, Government Exams, and JEE, NEET, CUET & NDA.",
    primaryCta: "Book a Free Demo Class",
    secondaryCta: "Explore Programs",
    image: "/images/hero-classroom.jpg",
    imageAlt:
      "Senior faculty mentor teaching focused students inside a sunlit Star Academy classroom",
  },
  contact: {
    phoneDisplay: "+91 98000 00000",
    phoneHref: "tel:+919800000000",
    whatsappNumber: "919800000000",
    whatsappMessage:
      "Hello Star Academy, I would like to enquire about admission and a free demo class.",
    email: "admissions@staracademy-demo.example",
    addressLines: [
      "2nd Floor, Vidya Arcade, Main Station Road",
      "Near Central Park Circle, Jaipur, Rajasthan 302001",
    ],
    addressShort: "Main Station Road, Jaipur (Placeholder)",
    city: "Jaipur",
    state: "Rajasthan",
    postalCode: "302001",
    country: "IN",
    timings: [
      { days: "Monday – Saturday", hours: "7:30 AM – 8:00 PM" },
      { days: "Sunday (Tests & Counselling)", hours: "9:00 AM – 2:00 PM" },
    ],
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=75.7873%2C26.9024%2C75.8173%2C26.9224&layer=mapnik",
    mapDirectionsUrl: "https://www.openstreetmap.org/?mlat=26.9124&mlon=75.8023#map=15/26.9124/75.8023",
  },
  keyFacts: [
    { label: "Small batch size", value: "35 students max" },
    { label: "Weekly assessment", value: "Sunday test series" },
    { label: "Parent updates", value: "Bi-weekly reports" },
    { label: "Demo class", value: "Free, no obligation" },
  ],
  about: {
    mission:
      "Star Academy was built around a simple principle: most students do not need louder promises—they need clear explanations, steady practice, and honest feedback every week.",
    story: [
      "Every classroom batch is limited to 35 students so teachers know each learner's strengths and weak areas by name. Syllabus planning follows school calendars and official exam notifications, leaving ample time for revision and full-length mock tests.",
      "Parents receive regular attendance alerts and bi-weekly test summaries so home support stays aligned with classroom progress.",
    ],
    pillars: [
      {
        title: "Concept-first teaching",
        detail:
          "Classes begin from textbook fundamentals before progressing to exam-level problem sets and previous-year questions.",
      },
      {
        title: "Disciplined testing",
        detail:
          "Chapter tests, cumulative revisions, and OMR or CBT mock exams build speed and accuracy without last-minute panic.",
      },
      {
        title: "Individual doubt clinics",
        detail:
          "Daily 45-minute doubt resolution slots after class ensure backlogs are cleared the same week.",
      },
      {
        title: "Transparent parent reviews",
        detail:
          "Monthly parent-teacher interactions share real test scores, attendance records, and actionable next steps.",
      },
    ],
    facilities: [
      "Well-lit, air-cooled classrooms with clear board visibility",
      "Printed study modules and chapter-wise practice sheets",
      "Quiet reading room for self-study before and after batches",
      "OMR scanner evaluation and CBT practice lab for mock tests",
    ],
  },
  categories: [
    {
      slug: "boards",
      title: "Board Preparation",
      shortTitle: "Classes 9–12",
      subtitle: "CBSE, ICSE & State Boards",
      description:
        "Strong conceptual grounding in Science, Mathematics, Commerce, and English with answer-writing practice tailored to board marking schemes.",
      whoItsFor: "Students of Classes 9, 10, 11, and 12 aiming for consistent school and board scores.",
      highlights: [
        "NCERT & reference textbook coverage with structured notes",
        "Monthly unit tests with step-by-step marking feedback",
        "Pre-board full syllabus mock papers and revision clinics",
        "Dedicated Maths & Science problem-solving hours",
      ],
      programs: [
        {
          id: "boards-9-10",
          name: "Foundation Boards (Classes 9 & 10)",
          target: "Class 9 / Class 10",
          duration: "10 Months",
          subjects: "Mathematics, Science, English & Social Studies",
          batchMode: "Offline Classroom",
        },
        {
          id: "boards-11-12-sci",
          name: "Senior Secondary Science (Classes 11 & 12)",
          target: "Class 11 / Class 12",
          duration: "10 Months",
          subjects: "Physics, Chemistry, Mathematics / Biology & English",
          batchMode: "Offline Classroom",
        },
        {
          id: "boards-11-12-com",
          name: "Senior Secondary Commerce (Classes 11 & 12)",
          target: "Class 11 / Class 12",
          duration: "10 Months",
          subjects: "Accountancy, Economics, Business Studies & Maths",
          batchMode: "Offline Classroom",
        },
      ],
      batches: [
        {
          batchName: "Class 9 & 10 Evening Batch",
          days: "Mon – Fri",
          time: "4:00 PM – 6:30 PM",
          startDate: "15 January 2027",
          seatsNote: "Limited to 35 students",
        },
        {
          batchName: "Class 11 Science Batch",
          days: "Mon – Sat",
          time: "3:30 PM – 6:30 PM",
          startDate: "20 January 2027",
          seatsNote: "Admissions open",
        },
        {
          batchName: "Class 12 Board Revision Batch",
          days: "Mon – Sat",
          time: "8:00 AM – 11:00 AM",
          startDate: "10 January 2027",
          seatsNote: "Fast-track batch",
        },
      ],
      feeNote:
        "Fees vary by class and subject combination. Flexible quarterly instalments are available. Visit the centre or request a callback for the current fee structure.",
      seoTitle: "Board Preparation Coaching (Classes 9–12) | Star Academy",
      seoDescription:
        "Structured classroom coaching for Classes 9–12 CBSE, ICSE, and State Boards with regular unit tests, NCERT mastery, and parent progress updates.",
    },
    {
      slug: "government-exams",
      title: "Government Exams",
      shortTitle: "SSC · Banking · Railway",
      subtitle: "SSC, Banking, Railway, Police & State PSC",
      description:
        "Focused preparation for Quantitative Aptitude, Reasoning, English, and General Awareness with timed speed drills and full-length mock tests.",
      whoItsFor: "Graduates and Class 12 pass students preparing for central and state recruitment exams.",
      highlights: [
        "Shortcut methods balanced with core conceptual clarity",
        "Daily sectional speed drills and current affairs digests",
        "Full-length OMR & computer-based mock test series",
        "Dedicated State GK and static awareness sessions",
      ],
      programs: [
        {
          id: "govt-ssc-cgl",
          name: "SSC CGL / CHSL / MTS Integrated",
          target: "12th Pass / Graduate",
          duration: "8 Months",
          subjects: "Quant, Reasoning, English & General Awareness",
          batchMode: "Offline + Test Series",
        },
        {
          id: "govt-banking",
          name: "Banking (IBPS, SBI PO & Clerk)",
          target: "Graduate",
          duration: "6 Months",
          subjects: "Quant, Reasoning, English, Banking & Financial Awareness",
          batchMode: "Offline + CBT Mocks",
        },
        {
          id: "govt-railway-police",
          name: "Railway (RRB NTPC/Group D) & Police",
          target: "10th / 12th Pass / Graduate",
          duration: "6 Months",
          subjects: "Maths, General Science, Reasoning & GK",
          batchMode: "Offline Classroom",
        },
        {
          id: "govt-state-psc",
          name: "State PSC Prelims Foundation",
          target: "Graduate",
          duration: "10 Months",
          subjects: "Polity, History, Geography, Economy, CSAT & State GK",
          batchMode: "Offline + Answer Writing",
        },
      ],
      batches: [
        {
          batchName: "Morning SSC & Railway Batch",
          days: "Mon – Sat",
          time: "7:30 AM – 10:30 AM",
          startDate: "18 January 2027",
          seatsNote: "New batch starting",
        },
        {
          batchName: "Banking & Insurance Batch",
          days: "Mon – Fri",
          time: "11:00 AM – 1:30 PM",
          startDate: "25 January 2027",
          seatsNote: "Admissions open",
        },
        {
          batchName: "State PSC Evening Batch",
          days: "Mon – Sat",
          time: "5:00 PM – 7:45 PM",
          startDate: "1 February 2027",
          seatsNote: "Ideal for working aspirants",
        },
      ],
      feeNote:
        "Fees depend on exam track and whether you choose the full classroom course or test-series module. Request a callback for exact fee details and scholarship test dates.",
      seoTitle: "Government Exam Coaching: SSC, Banking, Railway, Police & State PSC | Star Academy",
      seoDescription:
        "Classroom coaching and timed mock test series for SSC, IBPS/SBI Banking, Railway, Police, and State PSC exams with experienced mentors.",
    },
    {
      slug: "competitive-exams",
      title: "Competitive Exams",
      shortTitle: "JEE · NEET · CUET · NDA",
      subtitle: "Engineering, Medical, University & Defence",
      description:
        "Rigorous concept building, problem-solving practice, and exam temperament training designed for national-level entrance examinations.",
      whoItsFor: "Class 11, Class 12, and dropper students preparing for JEE, NEET, CUET, or NDA.",
      highlights: [
        "Integrated Board + Entrance syllabus pacing to avoid overlap",
        "Daily Practice Problems (DPP) with next-day discussion",
        "All-India pattern CBT and OMR mock test schedule",
        "One-to-one mentoring and paper analysis sessions",
      ],
      programs: [
        {
          id: "comp-jee",
          name: "JEE Main & Advanced (2-Year / 1-Year / Dropper)",
          target: "Class 11 / 12 / Dropper",
          duration: "10–22 Months",
          subjects: "Physics, Chemistry & Mathematics",
          batchMode: "Offline + CBT Mocks",
        },
        {
          id: "comp-neet",
          name: "NEET-UG Medical (2-Year / 1-Year / Dropper)",
          target: "Class 11 / 12 / Dropper",
          duration: "10–22 Months",
          subjects: "Physics, Chemistry & Biology (Botany + Zoology)",
          batchMode: "Offline + OMR Mocks",
        },
        {
          id: "comp-cuet",
          name: "CUET-UG Crash & Regular Program",
          target: "Class 12 / Dropper",
          duration: "4–6 Months",
          subjects: "Language, Domain Subjects & General Test",
          batchMode: "Offline + Mock Lab",
        },
        {
          id: "comp-nda",
          name: "NDA Written Exam Preparation",
          target: "Class 11 / 12 / Passed",
          duration: "6 Months",
          subjects: "Mathematics & General Ability Test (GAT)",
          batchMode: "Offline Classroom",
        },
      ],
      batches: [
        {
          batchName: "JEE / NEET Morning Target Batch",
          days: "Mon – Sat",
          time: "8:00 AM – 12:30 PM",
          startDate: "22 January 2027",
          seatsNote: "Scholarship test available",
        },
        {
          batchName: "JEE / NEET Integrated Evening",
          days: "Mon – Sat",
          time: "4:00 PM – 7:30 PM",
          startDate: "27 January 2027",
          seatsNote: "School-friendly timings",
        },
        {
          batchName: "CUET & NDA Weekend Intensive",
          days: "Sat – Sun + 2 Weekday Labs",
          time: "9:30 AM – 1:30 PM",
          startDate: "30 January 2027",
          seatsNote: "Admissions open",
        },
      ],
      feeNote:
        "Tuition fees depend on program duration and scholarship performance. Speak with our academic counsellor for the complete fee sheet and instalment schedule.",
      seoTitle: "JEE, NEET, CUET & NDA Coaching | Star Academy",
      seoDescription:
        "Dedicated classroom programs for JEE Main & Advanced, NEET-UG, CUET, and NDA with daily practice sheets, mock tests, and doubt clinics.",
    },
  ] as CourseCategory[],
  resultSummary: [
    { value: "96.4%", label: "Top Class 12 Science score (demo)" },
    { value: "42+", label: "Selections in SSC & Banking (demo)" },
    { value: "18", label: "99+ percentile JEE scorers (demo)" },
    { value: "615+", label: "Highest NEET score band (demo)" },
  ],
  results: [
    {
      id: "res-1",
      name: "Ananya Verma",
      exam: "CBSE Class 12 (Science)",
      achievement: "96.4% Aggregate",
      year: "2026",
      category: "boards",
    },
    {
      id: "res-2",
      name: "Rohan Kulkarni",
      exam: "JEE Main",
      achievement: "99.12 Percentile",
      year: "2026",
      category: "competitive-exams",
    },
    {
      id: "res-3",
      name: "Meera Nair",
      exam: "NEET-UG",
      achievement: "632 / 720 Marks",
      year: "2026",
      category: "competitive-exams",
    },
    {
      id: "res-4",
      name: "Vikram Singh",
      exam: "SSC CGL",
      achievement: "Final Merit List",
      year: "2026",
      category: "government-exams",
    },
    {
      id: "res-5",
      name: "Priya Deshmukh",
      exam: "IBPS PO",
      achievement: "Selected (Scale I)",
      year: "2026",
      category: "government-exams",
    },
    {
      id: "res-6",
      name: "Kabir Sharma",
      exam: "CBSE Class 10",
      achievement: "97.2% Aggregate",
      year: "2026",
      category: "boards",
    },
  ] as StudentResult[],
  faculty: [
    {
      id: "fac-1",
      name: "Dr. Arvind Mehta",
      role: "Academic Head · Physics & Maths",
      subject: "JEE / Class 11–12 Physics",
      qualification: "M.Sc. Physics, Ph.D.",
      experience: "14+ years teaching",
      image: "/images/faculty-1.jpg",
      imageAlt: "Portrait of Dr. Arvind Mehta, Academic Head for Physics and Mathematics",
      bio: "Known for breaking down mechanics and calculus into intuitive classroom steps with zero rote memorisation.",
    },
    {
      id: "fac-2",
      name: "Dr. Neha Iyer",
      role: "Senior Faculty · Biology",
      subject: "NEET-UG / Class 11–12 Biology",
      qualification: "M.Sc. Biotechnology, Ph.D.",
      experience: "11+ years teaching",
      image: "/images/faculty-2.jpg",
      imageAlt: "Portrait of Dr. Neha Iyer, Senior Biology Faculty for NEET-UG",
      bio: "Focuses on line-by-line NCERT mastery, diagram recall, and assertion-reason accuracy for medical aspirants.",
    },
    {
      id: "fac-3",
      name: "Rajesh Bansal",
      role: "Lead Mentor · Quantitative Aptitude",
      subject: "SSC, Banking, Railway & NDA",
      qualification: "M.A. Economics, B.Ed.",
      experience: "12+ years teaching",
      image: "/images/faculty-3.jpg",
      imageAlt: "Portrait of Rajesh Bansal, Lead Mentor for Quantitative Aptitude",
      bio: "Trains government exam aspirants to balance mental calculation speed with high accuracy under strict timer pressure.",
    },
    {
      id: "fac-4",
      name: "Sunita Rao",
      role: "Senior Faculty · English & Boards",
      subject: "Class 9–12 English & CUET Language",
      qualification: "M.A. English Literature, B.Ed.",
      experience: "13+ years teaching",
      image: "/images/faculty-4.jpg",
      imageAlt: "Portrait of Sunita Rao, Senior Faculty for English and Board Preparation",
      bio: "Guides students in structured board answer writing, reading comprehension, and exam-ready grammar.",
    },
  ] as FacultyMember[],
  testimonials: [
    {
      id: "test-1",
      quote:
        "The biggest relief as a parent was receiving regular test updates every two weeks. My daughter's confidence in Class 12 Physics and Maths improved steadily before pre-boards.",
      author: "Suresh Agarwal",
      relation: "Parent of Class 12 Student",
      category: "boards",
    },
    {
      id: "test-2",
      quote:
        "Classes are calm and focused rather than overcrowded. Daily doubt sessions right after the lecture meant I never carried confusion into the next chapter.",
      author: "Rohan Kulkarni",
      relation: "JEE Main Classroom Student",
      category: "competitive-exams",
    },
    {
      id: "test-3",
      quote:
        "The Sunday timed mock tests and honest post-test analysis helped me cut silly mistakes in Quantitative Aptitude during my Banking and SSC attempts.",
      author: "Priya Deshmukh",
      relation: "Banking & SSC Aspirant",
      category: "government-exams",
    },
  ] as Testimonial[],
  notices: [
    {
      id: "not-1",
      date: "10 Jan 2027",
      type: "New Batch",
      title: "Class 12 Board Revision & Pre-Board Batch",
      detail: "Morning slot (8:00 AM – 11:00 AM) with full-syllabus mock papers and answer evaluation.",
      category: "boards",
    },
    {
      id: "not-2",
      date: "12 Jan 2027",
      type: "Test Date",
      title: "All-Student Scholarship & Aptitude Test",
      detail: "Sunday, 10:00 AM at the campus. Applicable for 2027 Board, JEE, NEET, and SSC batches.",
      category: "all",
    },
    {
      id: "not-3",
      date: "18 Jan 2027",
      type: "New Batch",
      title: "SSC CGL / CHSL & Railway Morning Batch",
      detail: "Fresh foundation batch starting 7:30 AM – 10:30 AM with printed practice sheets.",
      category: "government-exams",
    },
    {
      id: "not-4",
      date: "22 Jan 2027",
      type: "Admission",
      title: "JEE & NEET 2027–28 Early Bird Demo Week",
      detail: "Attend two complimentary classroom demo sessions and meet subject mentors.",
      category: "competitive-exams",
    },
    {
      id: "not-5",
      date: "24 Jan 2027",
      type: "Test Date",
      title: "Open Sunday Mock Test (NEET / JEE Pattern)",
      detail: "OMR and CBT practice slots available from 9:30 AM. Prior seat registration required.",
      category: "competitive-exams",
    },
  ] as NoticeItem[],
};

export function getCategoryBySlug(slug: string): CourseCategory | undefined {
  return instituteData.categories.find((cat) => cat.slug === slug);
}

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || instituteData.contact.whatsappMessage);
  return `https://wa.me/${instituteData.contact.whatsappNumber}?text=${msg}`;
}
