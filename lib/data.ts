export const brand = {
  name: "Saujiyans Group of Institutions",
  legal: "SMT. Susheela Yadav and Kitabi Devi Charitable Trust",
  email: "info@saujiyansgroup.com",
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
  logo?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  principalName?: string;
  principalPhoto?: string;
  principalMessage?: string;
  achievements?: string;
  activities?: string;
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
    logo: "/schools/demo-logo.png",
    address: "Ashok Nagar, Kurawali Road, Mainpuri, Uttar Pradesh 205001",
    phone: "+91 94584 73347, +91 83958 82403",
    email: "drk3samainpuri@gmail.com",
    website: "/schools/cbse-mainpuri",
    principalName: "Demo Principal, CBSE Mainpuri",
    principalPhoto: "/people/demo-principal-cbse.png",
    principalMessage: "Demo message: the office can replace this principal note in Admin. The school asks students to study with discipline, care, and regular practice.",
    achievements: "Session 2025–26 Class 10 toppers of this CBSE school are on the Achievements page. The highest published mark is 96%.",
    activities: "Sport, laboratories, and school gatherings are part of the CBSE campus day. The office can add more photographs in Admin.",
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
    logo: "/schools/demo-logo.png",
    address: "Ashok Nagar, Kurawali Road, Mainpuri, Uttar Pradesh 205001. Entry from Gate No. 6.",
    phone: "+91 74172 21513",
    email: "drksaicsemainpuri23@gmail.com",
    website: "/schools/icse-mainpuri",
    principalName: "Dr. Gowri S",
    principalPhoto: "/people/demo-principal-icse.png",
    principalMessage: "Demo message: the office can replace this principal note and photograph in Admin. The ICSE school follows the CISCE syllabus from Nursery onward.",
    achievements: "Demo note: ICSE results and awards can be added here from Admin when the office shares the list.",
    activities: "The ICSE campus lists labs, smart classrooms, a library, sports, a hostel, and GPS buses.",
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
    logo: "/schools/demo-logo.png",
    address: "Ashok Nagar, Kurawali Road, Mainpuri, Uttar Pradesh 205001",
    phone: "+91 82180 71055",
    email: "stateboard.mainpuri@saujiyansgroup.com",
    website: "/schools/adarsh-rashtriya-aavasiya-vidyalay",
    principalName: "Demo Principal, UP Board",
    principalPhoto: "/people/demo-principal-up.png",
    principalMessage: "Demo message: the office can replace this principal note in Admin. This residential school prepares students for the Uttar Pradesh Board.",
    achievements: "Demo note: UP Board results and awards can be added here from Admin.",
    activities: "Boarding, laboratories, and the residential day are part of this campus. The office can add photographs in Admin.",
  },
  {
    slug: "cbse-agra",
    name: "Dr. Kiran Saujiya School Taj City Agra",
    board: "CBSE",
    city: "Agra",
    state: "Uttar Pradesh",
    grades: "CBSE",
    students: "Enquire",
    blurb:
      "Dr. Kiran Saujiya School, Taj City, Agra, is a CBSE co-educational school. Students follow the CBSE syllabus. Admission desk: +91 74172 21513.",
    image: "/gallery/science-class.jpg",
    imageAlt: "Demo photograph for the Agra school. The office can replace this with the Agra building photo.",
    facilities: ["CBSE curriculum", "Co-educational"],
    logo: "/schools/demo-logo.png",
    address: "Taj City, Agra, Uttar Pradesh. Demo line: the office can add the full street address in Admin.",
    phone: "+91 74172 21513",
    email: "cbse.tajcityagra@saujiyansgroup.com",
    website: "/schools/cbse-agra",
    principalName: "Demo Principal, Agra",
    principalPhoto: "/people/demo-principal-agra.png",
    principalMessage: "Demo message: the office can replace this principal note in Admin. The Agra school follows the CBSE syllabus.",
    achievements: "Demo note: Agra results and awards can be added here from Admin.",
    activities: "Demo note: Agra sports, labs, and campus activities can be added here from Admin.",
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
    place: "Demo Principal, CBSE Mainpuri",
    image: "/people/demo-principal-cbse.png",
    imageAlt: "Demo photograph for the CBSE Mainpuri principal",
  },
  {
    name: "ICSE, Mainpuri",
    role: "Principal",
    place: "Dr. Gowri S",
    image: "/people/demo-principal-icse.png",
    imageAlt: "Demo photograph for the ICSE Mainpuri principal",
  },
  {
    name: "UP Board, Mainpuri",
    role: "Principal",
    place: "Demo Principal, UP Board",
    image: "/people/demo-principal-up.png",
    imageAlt: "Demo photograph for the UP Board principal",
  },
  {
    name: "CBSE, Agra",
    role: "Principal",
    place: "Demo Principal, Agra",
    image: "/people/demo-principal-agra.png",
    imageAlt: "Demo photograph for the Agra principal",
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
    title: "Admissions open for 2027–28",
    date: "2026",
    campus: "Mainpuri and Agra",
    excerpt: "Ask the campus for a seat. The Mainpuri desks are open for CBSE and ICSE.",
    image: "/gallery/campus-building.jpg",
    imageAlt: "Dr. Kiran Saujiya CBSE school building in Mainpuri",
    body: [
      "Admissions for the 2027–28 session are open.",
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
