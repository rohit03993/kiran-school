export const brand = {
  name: "Dr. Kiran Saujiya",
  legal: "Adarsh Rashtriya Group of Institutions",
  email: "drk3samainpuri@gmail.com",
  phone: "+91 94584 73347, +91 83958 82403",
  address: "Ashok Nagar, Kurawali Road, Mainpuri, Uttar Pradesh 205001",
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  {
    label: "Schools",
    href: "/#schools",
    children: [
      { label: "All schools", href: "/#schools" },
      { label: "CBSE, Mainpuri", href: "/schools/cbse-mainpuri" },
      { label: "ICSE, Mainpuri", href: "/schools/icse-mainpuri" },
      { label: "UP Board, Mainpuri", href: "/schools/adarsh-rashtriya-aavasiya-vidyalay" },
      { label: "CBSE, Agra", href: "/schools/cbse-agra" },
    ],
  },
  { label: "Academics", href: "/#academics" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Admissions", href: "/#admissions" },
  { label: "Contact", href: "/#contact" },
];

export const enquiryTypes = ["Admissions", "Campus visit", "Careers", "General"] as const;

export const heroSlides = [
  {
    src: "/gallery/campus-building.jpg",
    alt: "Dr. Kiran Saujiya CBSE school building in Mainpuri",
  },
  {
    src: "/gallery/computer-lab.jpg",
    alt: "Students working in the computer lab",
  },
  {
    src: "/gallery/biology-lab.jpg",
    alt: "Students at the microscopes in the biology lab",
  },
  {
    src: "/gallery/chemistry-lab.jpg",
    alt: "Students in a science practical",
  },
  {
    src: "/gallery/science-class.jpg",
    alt: "Students in the science laboratory",
  },
];

export type Stat = {
  value: string;
  label: string;
  tone: "maroon" | "gold" | "photo";
  back: string;
  points?: string[];
  image?: string;
  imageAlt?: string;
};

export const stats: Stat[] = [
  {
    value: "PG–XII",
    label: "Classes",
    tone: "maroon",
    back: "The CBSE academy teaches from PG to Class 12.",
    image: "/gallery/biology-lab.jpg",
    imageAlt: "Students in the biology laboratory",
  },
  {
    value: "3",
    label: "Boards",
    tone: "gold",
    back: "A child follows the board of the school they join.",
    points: ["CBSE", "ICSE", "UP Board"],
    image: "/gallery/campus-building.jpg",
    imageAlt: "Dr. Kiran Saujiya CBSE school building in Mainpuri",
  },
  {
    value: "2,200+",
    label: "Students",
    tone: "photo",
    back: "Learners enrolled at the CBSE senior secondary school in Mainpuri.",
    image: "/gallery/computer-lab.jpg",
    imageAlt: "Students in the computer laboratory",
  },
  {
    value: "2014",
    label: "ICSE since",
    tone: "maroon",
    back: "ICSE Dr. Kiran Saujiya School was established in 2014. Its CISCE affiliation number is UP-513.",
    image: "/header/building-2.jpg",
    imageAlt: "ICSE Dr. Kiran Saujiya School building",
  },
];

export type School = {
  slug: string;
  name: string;
  board: string;
  city: string;
  state: string;
  grades: string;
  students: string;
  blurb: string;
  image: string;
  imageAlt: string;
  facilities: string[];
};

export const schools: School[] = [
  {
    slug: "cbse-mainpuri",
    name: "Dr. Kiran Saujiya Sr. Sec. Edu. Academy",
    board: "CBSE",
    city: "Mainpuri",
    state: "Uttar Pradesh",
    grades: "PG to Class 12",
    students: "2,200+",
    blurb:
      "Senior secondary education from PG to Class 12, affiliated to CBSE, New Delhi, affiliation 2131714. The school is at Ashok Nagar, Kurawali Road, Mainpuri. Desk: +91 94584 73347 and +91 83958 82403.",
    image: "/gallery/campus-building.jpg",
    imageAlt: "Dr. Kiran Saujiya CBSE school building in Mainpuri",
    facilities: ["Biology lab", "Chemistry lab", "Physics lab", "Computer lab", "Auditorium"],
  },
  {
    slug: "icse-mainpuri",
    name: "ICSE Dr. Kiran Saujiya School",
    board: "ICSE",
    city: "Mainpuri",
    state: "Uttar Pradesh",
    grades: "Nursery to Class 12",
    students: "Enquire",
    blurb:
      "Co-educational school affiliated to CISCE, New Delhi, affiliation UP-513. Established in 2014 at Ashok Nagar, Kurawali Road, Mainpuri, with entry from Gate No. 6. Labs, smart classrooms, a library, sports, hostel, and GPS buses are on campus. Desk: +91 74172 21513.",
    image: "/header/building-2.jpg",
    imageAlt: "ICSE Dr. Kiran Saujiya School building, Mainpuri",
    facilities: ["Science and computer labs", "Smart classrooms", "Library and auditorium", "Sports", "Hostel", "GPS transport"],
  },
  {
    slug: "adarsh-rashtriya-aavasiya-vidyalay",
    name: "Adarsh Rashtriya Aavasiya Vidyalay",
    board: "UP Board",
    city: "Mainpuri",
    state: "Uttar Pradesh",
    grades: "UP Board",
    students: "Enquire",
    blurb:
      "Residential school for the UP Board curriculum, at Ashok Nagar, Kurawali Road, Mainpuri, beside the CBSE and ICSE wings. Admission desk: +91 94584 73347 and +91 83958 82403.",
    image: "/gallery/computer-lab.jpg",
    imageAlt: "Students in the computer laboratory. A separate photograph of the UP Board building is not on file yet.",
    facilities: ["UP Board curriculum", "Residential school", "With the CBSE and ICSE wings"],
  },
  {
    slug: "cbse-agra",
    name: "Dr. Kiran Saujiya Sr. Sec. School",
    board: "CBSE",
    city: "Agra",
    state: "Uttar Pradesh",
    grades: "CBSE",
    students: "Enquire",
    blurb:
      "CBSE senior secondary teaching in Agra. Students follow the CBSE syllabus. The street address and admission phone will be added when the office shares them.",
    image: "/gallery/science-class.jpg",
    imageAlt: "Students in the science laboratory. A photograph of the Agra building is not on file yet.",
    facilities: ["CBSE curriculum", "Co-educational"],
  },
];

export const benefits = [
  {
    title: "Strong academics",
    body: "Reading, number work, and the sciences are taught in order, so each class prepares the student for the next.",
  },
  {
    title: "Learning by doing",
    body: "Activity, play, and projects sit inside the lesson, with time for the individual child.",
  },
  {
    title: "Discipline",
    body: "Punctuality, regular attendance, and respect for the classroom are part of the school day.",
  },
  {
    title: "Labs and books",
    body: "Science laboratories, computer rooms, and the library are used in the timetable, not only on a visit day.",
  },
  {
    title: "Beyond the textbook",
    body: "Sport, art, debate, and house activities give practice in confidence, speech, and teamwork.",
  },
  {
    title: "Values",
    body: "Self-esteem, responsibility, and hard work are taught beside the syllabus.",
  },
];

export const partners = [
  "Horizon Labs",
  "Aaroh Music",
  "Nexa Sports",
  "Open Library Trust",
  "Fieldnote Design",
  "Harbour Health",
];

export type Guide = {
  name: string;
  role: string;
  place: string;
  image?: string;
  imageAlt?: string;
  focus?: string;
};

export const directors: Guide[] = [
  {
    name: "Dr. Ashok Kumar",
    role: "Director",
    place: "Saujiyans Group",
    image: "/people/ashok-kumar.jpg",
    imageAlt: "Dr. Ashok Kumar, Director",
  },
  {
    name: "Mr. Vidyanshu Saujiya",
    role: "Managing Director",
    place: "Saujiyans Group",
    image: "/people/vidyanshu-saujiya.jpg",
    imageAlt: "Mr. Vidyanshu Saujiya, Managing Director",
    focus: "object-[center_18%]",
  },
  {
    name: "Dr. Kiran Saujiya",
    role: "Vice Chairperson",
    place: "Saujiyans Group",
    image: "/people/kiran-saujiya-vc.jpg",
    imageAlt: "Dr. Kiran Saujiya, Vice Chairperson",
    focus: "object-[center_30%]",
  },
  {
    name: "Mr. Tejasvi Ashok Saujiya",
    role: "Chief Technical & Strategic Advisor",
    place: "Saujiyans Group",
    imageAlt: "Mr. Tejasvi Ashok Saujiya, Chief Technical and Strategic Advisor",
  },
];

export const principals: Guide[] = [
  {
    name: "CBSE, Mainpuri",
    role: "Principal",
    place: "Name and photograph are with the office",
  },
  {
    name: "ICSE, Mainpuri",
    role: "Principal",
    place: "Name and photograph are with the office",
  },
  {
    name: "UP Board, Mainpuri",
    role: "Principal",
    place: "Name and photograph are with the office",
  },
  {
    name: "CBSE, Agra",
    role: "Principal",
    place: "Name and photograph are with the office",
  },
];

export const guides: Guide[] = [...directors, ...principals];

export const leaders = [
  {
    name: "Dr. Ashok Kumar",
    role: "Director",
    note: "Director of the group. The academy site also calls him Chair Person, and the CBSE record names him principal of the Mainpuri academy.",
  },
  {
    name: "Mr. Vidyanshu Saujiya",
    role: "Managing Director",
    note: "Managing Director. Holds the schools to academic results and to the wider life of the child.",
  },
  {
    name: "Dr. Kiran Saujiya",
    role: "Vice Chairperson",
    note: "Vice Chairperson. The schools are named for her, and she watches over the standard of teaching.",
  },
];

export type Insight = {
  slug: string;
  title: string;
  date: string;
  campus: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
};

export const insights: Insight[] = [
  {
    slug: "icse-inauguration",
    title: "ICSE campus inauguration",
    date: "5 February 2026",
    campus: "Mainpuri",
    excerpt: "The ICSE school marked its grand inauguration with the chief guest from CISCE, New Delhi.",
    image: "/header/building-2.jpg",
    imageAlt: "ICSE Dr. Kiran Saujiya School building",
    body: [
      "ICSE Dr. Kiran Saujiya School held its grand inauguration on 5 February 2026.",
      "Dr. Joseph Emmanuel, Chief Executive and Secretary of CISCE, New Delhi, was the chief guest.",
      "The school is affiliated to CISCE as UP-513 and stands at Ashok Nagar, Kurawali Road, Mainpuri.",
    ],
  },
  {
    slug: "cbse-class-10-results",
    title: "CBSE Class 10 results, 2025–26",
    date: "2026",
    campus: "Mainpuri",
    excerpt: "Pragati Yadav scored 96% in the Class 10 board examination at the Mainpuri CBSE school.",
    image: "/gallery/biology-lab.jpg",
    imageAlt: "Students in the biology laboratory",
    body: [
      "The Mainpuri CBSE academy published its Class 10 toppers for 2025–26.",
      "Pragati Yadav scored 96%. Aditya Kumar and Pratyush Pratap Singh scored 95.8%. Saksham Verma and Ayush Yadav scored 95.6%.",
      "The names the school published are on the Achievements page of this site.",
    ],
  },
  {
    slug: "cbse-class-12-results",
    title: "CBSE Class 12 results, 2025–26",
    date: "2026",
    campus: "Mainpuri",
    excerpt: "Prashant Yadav scored 96.6% in the Class 12 board examination.",
    image: "/gallery/chemistry-lab.jpg",
    imageAlt: "Students in a science practical",
    body: [
      "The Mainpuri CBSE academy published its Class 12 toppers for 2025–26.",
      "Prashant Yadav scored 96.6%. Janvi Shakya scored 94.2%. Alisha Nigam scored 93.8%. Shivansh Kumar scored 93.6%.",
      "The names the school published are on the Achievements page of this site.",
    ],
  },
  {
    slug: "admissions-2026-27",
    title: "Admissions open for 2026–27",
    date: "2026",
    campus: "Mainpuri and Agra",
    excerpt: "Ask the campus for a seat. The Mainpuri desks are open for CBSE and ICSE.",
    image: "/gallery/campus-building.jpg",
    imageAlt: "Dr. Kiran Saujiya CBSE school building in Mainpuri",
    body: [
      "Admissions for the 2026–27 session are open.",
      "Mainpuri CBSE: +91 94584 73347, +91 83958 82403, drk3samainpuri@gmail.com.",
      "Mainpuri ICSE: +91 74172 21513, drksaicsemainpuri23@gmail.com. For the UP Board college and the Agra CBSE school, use the same form and name the campus.",
    ],
  },
];

export const jobs = [
  {
    title: "Teacher",
    campus: "Mainpuri and Agra",
    type: "Enquiry",
    summary: "Write with the subject and the classes you can teach. The school office will reply when a post is open.",
  },
];

export const programmes = [
  {
    title: "The right syllabus",
    body: "A student follows CBSE, ICSE, or the Uttar Pradesh Board. The examination is the one that board conducts.",
  },
  {
    title: "The early years",
    body: "Nursery and primary classes build the habits of reading, number work, and staying with a task.",
  },
  {
    title: "Senior school",
    body: "Classes 9 to 12 prepare students for the board examination and for the course they choose next.",
  },
];
