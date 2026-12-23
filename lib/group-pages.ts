export type GroupPage = {
  title: string;
  kicker: string;
  text: string;
  paragraphs: string[];
  photos?: { src: string; alt: string }[];
  groups?: { heading: string; lines: string[] }[];
};

const desk = "Mainpuri desk: +91 94584 73347 or +91 83958 82403. Email: drk3samainpuri@gmail.com. ICSE desk: +91 74172 21513.";

export const groupPages: Record<string, GroupPage> = {
  legacy: {
    kicker: "About us",
    title: "Our legacy",
    text: "Dr. Kiran Saujiya Senior Secondary Educational Academy is an initiative of the SMT. Susheela Yadav and Kitabi Devi Charitable Trust.",
    paragraphs: [
      "The academy in Mainpuri is affiliated to CBSE, New Delhi. The affiliation number is 2131714. Classes run from PG to Class 12.",
      "The campus is at Ashok Nagar, Kurawali Road, Mainpuri, Uttar Pradesh 205001. The group also runs an ICSE school and a UP Board residential school on the same road.",
      "The trust’s stated work is quality education, academic strength, moral values, discipline, and the all-round growth of the child.",
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/header/building-2.jpg", alt: "ICSE school building in Mainpuri" },
    ],
  },
  vision: {
    kicker: "About us",
    title: "Vision and mission",
    text: "The academy says it wants every student to leave with knowledge, confidence, and the habits of a responsible citizen.",
    paragraphs: [
      "The published aim is a progressive, student-centred school: curiosity, creativity, critical thinking, and learning that continues after the examination.",
      "Dr. Kiran Saujiya describes education as a long journey, and the school’s work as preparing the student for the challenges of life.",
      "Dr. Ashok Kumar, Chair Person, describes the academy as a new institution of the group and quotes the idea that education is a powerful way to change the world.",
    ],
    photos: [
      { src: "/gallery/science-class.jpg", alt: "Students in a classroom" },
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
    ],
  },
  values: {
    kicker: "About us",
    title: "Core values",
    text: "The academy lists these as the way of life at KSA, not only as a slogan.",
    paragraphs: [
      "Self-esteem. Responsibility and morality. Education by mentoring.",
      "Academic, leadership, and creative potential. Critical, analytical, and independent thinking.",
      "Play-way learning and attention to the individual child sit beside discipline and hard work.",
    ],
    photos: [
      { src: "/gallery/science-class.jpg", alt: "Students learning together" },
      { src: "/gallery/biology-lab.jpg", alt: "Students in the biology laboratory" },
    ],
  },
  management: {
    kicker: "About us",
    title: "Management",
    text: "The CBSE academy is managed and operated under the SMT. Susheela Yadav and Kitabi Devi Charitable Trust.",
    paragraphs: [
      "Dr. Ashok Kumar is Chair Person. Dr. Kiran Saujiya is named with the school and writes on the purpose of education. The principal’s message on the academy site speaks of living the present day well.",
      "Day-to-day questions about a class, a document, or a visit go to the Mainpuri office.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/header/building-3.jpg", alt: "School building of the group" },
    ],
  },
  achievements: {
    kicker: "About us",
    title: "Achievements",
    text: "Session 2025–26 toppers of the Mainpuri CBSE academy, from the early years through Class 12.",
    paragraphs: [
      "Each name, class, mark, and photograph is saved on this website.",
      "Two lines from the school list are not shown. One mark is not a possible percentage, and one Class 9 line has no student name.",
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri CBSE campus" },
      { src: "/gallery/science-class.jpg", alt: "Students of the academy" },
    ],
  },
  coaching: {
    kicker: "Our institutions",
    title: "Coaching and competitive programmes",
    text: "Board preparation at the Mainpuri academy sits inside the school timetable, with qualified teachers and laboratory work.",
    paragraphs: [
      "Classes 9 and 10 are taught as CBSE board years. Classes 11 and 12 are the senior secondary stage.",
      "A separate coaching brand, fee, or timetable is not published on the academy site. Ask the desk which support is offered for the class you need.",
      desk,
    ],
    photos: [
      { src: "/gallery/science-class.jpg", alt: "Students preparing in class" },
      { src: "/gallery/computer-lab.jpg", alt: "Students working in the computer laboratory" },
    ],
  },
  hostel: {
    kicker: "Campus life",
    title: "Hostel and boarding",
    text: "Boarding is part of two Mainpuri schools in the group. It is not described as a separate hostel company.",
    paragraphs: [
      "ICSE Dr. Kiran Saujiya School, established in 2014, lists a hostel on campus, with entry from Gate No. 6 at Ashok Nagar, Kurawali Road.",
      "Adarsh Rashtriya Aavasiya Vidyalay is the UP Board residential school on the same road.",
      "Hostel fees, rooms, and rules are given by the office for the school you name. " + desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building beside the hostel schools" },
      { src: "/header/building-2.jpg", alt: "ICSE school building, where hostel stay is listed" },
    ],
  },
  sports: {
    kicker: "Campus life",
    title: "Sports",
    text: "Games and sport sit beside the syllabus, so a student practises fitness, teamwork, and fair play.",
    paragraphs: [
      "The campuses list sports and games as part of school life. Named teams and the weekly games timetable are kept at the campus.",
      "Demo note: the office can add the sports ground photographs and the games list in Admin.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "School campus used for outdoor activity" },
      { src: "/gallery/science-class.jpg", alt: "Students on campus" },
    ],
  },
  skills: {
    kicker: "Academics",
    title: "Skill development",
    text: "Students practise speech, computer work, laboratory skill, and the habits of a responsible learner.",
    paragraphs: [
      "Skill work sits inside the school day: reading aloud, laboratory practice, computer lessons, and activity that asks a child to finish a task.",
      "Parents also follow homework and messages on the StuCare app.",
      "Demo note: the office can add skill-class photographs in Admin.",
    ],
    photos: [
      { src: "/gallery/computer-lab.jpg", alt: "Students working in the computer lab" },
      { src: "/gallery/biology-lab.jpg", alt: "Students practising laboratory skill" },
    ],
  },
  library: {
    kicker: "Campus life",
    title: "Library",
    text: "The library is part of the school day. Students read, borrow books, and use the quiet room for study.",
    paragraphs: [
      "The ICSE school lists a library on campus. The UP Board school also lists a school library.",
      "Demo note: opening hours, the borrowing rule, and the library photographs can be replaced by the office in Admin.",
      desk,
    ],
    photos: [
      { src: "/gallery/science-class.jpg", alt: "Students in a learning room" },
      { src: "/gallery/computer-lab.jpg", alt: "Students using school learning resources" },
    ],
  },
  transport: {
    kicker: "Campus life",
    title: "Transport",
    text: "School buses bring students to campus. The ICSE school lists GPS buses.",
    paragraphs: [
      "Ask the admission desk for the route, the stop, and the transport fee for the school you name.",
      "Demo note: route names and bus photographs can be added by the office in Admin.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Campus gate used by school transport" },
      { src: "/header/building-2.jpg", alt: "ICSE campus, where GPS buses are listed" },
    ],
  },
  labs: {
    kicker: "Campus life",
    title: "Smart classes and laboratories",
    text: "Science laboratories, computer rooms, and digital classrooms are used in the timetable.",
    paragraphs: [
      "The CBSE campus lists biology, chemistry, physics, and computer laboratories.",
      "The ICSE school lists labs and smart classrooms. The UP Board school lists science, mathematics, and computer laboratories, and digital learning classrooms.",
      desk,
    ],
    photos: [
      { src: "/gallery/biology-lab.jpg", alt: "Students at the microscopes in the biology lab" },
      { src: "/gallery/chemistry-lab.jpg", alt: "Students in a science practical" },
      { src: "/gallery/computer-lab.jpg", alt: "Students working in the computer lab" },
      { src: "/gallery/science-class.jpg", alt: "Students in the science laboratory" },
    ],
  },
  curriculum: {
    kicker: "Academics",
    title: "Curriculum and pedagogy",
    text: "The CBSE academy teaches from PG to Class 12. Lessons join the syllabus with activity, play, and attention for each child.",
    paragraphs: [
      "Early years use a play-way start. Primary years build language, number, and habits of work. Middle years add subject depth and laboratory science.",
      "Secondary and senior secondary years follow CBSE preparation. The school describes international methods used with its own infrastructure and technology.",
      "A student follows the syllabus of the school they join: CBSE, ICSE, or the Uttar Pradesh Board.",
    ],
    photos: [
      { src: "/gallery/science-class.jpg", alt: "Students in class" },
      { src: "/gallery/biology-lab.jpg", alt: "Students in the biology laboratory" },
    ],
  },
  programs: {
    kicker: "Academics",
    title: "Academic programmes",
    text: "The Mainpuri CBSE academy sets out five stages, from the early years to Class 12.",
    paragraphs: [
      "Early years: PG, Nursery, LKG, and UKG. Primary: Classes 1 to 5. Middle: Classes 6 to 8.",
      "Secondary: Classes 9 and 10, with CBSE preparation. Senior secondary: Classes 11 and 12.",
      "ICSE Dr. Kiran Saujiya School teaches Nursery to Class 12 under CISCE affiliation UP-513.",
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "CBSE school building in Mainpuri" },
      { src: "/header/building-2.jpg", alt: "ICSE school building in Mainpuri" },
    ],
  },
  subjects: {
    kicker: "Academics",
    title: "Subject offerings",
    text: "The published stages name language, number, and the sciences, with laboratories from the middle years.",
    paragraphs: [
      "The campus lists biology, chemistry, physics, and computer laboratories.",
      "The exact subject choice for Class 11 and Class 12 is confirmed by the office for the session. It is not printed as a fixed list on the public homepage.",
      desk,
    ],
    photos: [
      { src: "/gallery/biology-lab.jpg", alt: "Students in the biology laboratory" },
      { src: "/gallery/chemistry-lab.jpg", alt: "Students in a science practical" },
    ],
  },
  assessment: {
    kicker: "Academics",
    title: "Examination and assessment",
    text: "Students are prepared for the examination of the board their school teaches.",
    paragraphs: [
      "The CBSE academy’s affiliation number is 2131714. Class 10 and Class 12 results for 2025–26 are published by the school as toppers’ lists.",
      "A notice on the academy site set a Genius Wing parent-teacher meeting for annual and pre-board examinations, Classes 6 to 12, on 29 November 2026, from 10:00 am to 12:00 noon.",
      "Report cards and the daily record are also shared with parents through the Stucare app.",
    ],
    photos: [
      { src: "/gallery/science-class.jpg", alt: "Students in class" },
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
    ],
  },
  calendar: {
    kicker: "Academics",
    title: "Academic calendar",
    text: "The working office is listed as Monday to Saturday, on school working days.",
    paragraphs: [
      "The public homepage does not print the full session calendar. Parents see attendance, syllabus, homework, and notices in Stucare.",
      "Ask the Mainpuri desk for the holiday list and the examination dates for a named class.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/gallery/science-class.jpg", alt: "Students on a school day" },
    ],
  },
  learning: {
    kicker: "Academics",
    title: "Learning resources",
    text: "Parents use the Stucare app for attendance, fees, homework, messages, and photographs.",
    paragraphs: [
      "The academy lists these uses: apply leave and see the approval, instant messages from school, the academic record, and fee payment from home.",
      "A separate public learning-management website is not named on the academy homepage. Stucare is the published parent app.",
      "Download and login details are given by the class teacher or the office.",
    ],
    photos: [
      { src: "/gallery/computer-lab.jpg", alt: "Students using computers at school" },
      { src: "/gallery/science-class.jpg", alt: "Students in a learning room" },
    ],
  },
  admissions: {
    kicker: "Admissions",
    title: "Admission process",
    text: "Ask the campus for a seat. Name the class and the school: CBSE, ICSE, or the UP Board residential school.",
    paragraphs: [
      "Mainpuri CBSE desk: +91 94584 73347 or +91 83958 82403, drk3samainpuri@gmail.com.",
      "ICSE desk: +91 74172 21513. The school was established in 2014. Affiliation UP-513.",
      "The enquiry form on this website is for the same request. Write the class and the school in the message.",
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/header/building-2.jpg", alt: "ICSE school building in Mainpuri" },
    ],
  },
  eligibility: {
    kicker: "Admissions",
    title: "Eligibility",
    text: "The CBSE academy admits from PG to Class 12. The ICSE school admits from Nursery to Class 12.",
    paragraphs: [
      "Age and the previous class record are checked by the office for the class you name. A single age table is not published on the homepage.",
      "A student follows one board: CBSE at the academy, ICSE at ICSE Dr. Kiran Saujiya School, or the Uttar Pradesh Board at Adarsh Rashtriya Aavasiya Vidyalay.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "CBSE campus in Mainpuri" },
      { src: "/header/building-2.jpg", alt: "ICSE campus in Mainpuri" },
    ],
  },
  fees: {
    kicker: "Admissions",
    title: "Fee structure",
    text: "The fee for a class is given by the school office. It is not printed as a public table on the academy homepage.",
    paragraphs: [
      "Parents can pay fees from home in the Stucare app once the school has opened the account.",
      "Ask for the figure for a named class and school. Do not rely on a number copied from an old notice.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/gallery/science-class.jpg", alt: "Students in class" },
    ],
  },
  documents: {
    kicker: "Admissions",
    title: "Required documents",
    text: "The office names the papers for the class. The public homepage does not print one list for every stage.",
    paragraphs: [
      "When you enquire, say the class and the school. The desk will tell you which certificates, photographs, and previous reports to bring.",
      "For a transfer into a higher class, carry the previous school’s record as well.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/header/building-2.jpg", alt: "ICSE school building in Mainpuri" },
    ],
  },
  dates: {
    kicker: "Admissions",
    title: "Important dates",
    text: "Admission dates for 2027–28 are confirmed by the campus, not by a fixed public calendar on this page.",
    paragraphs: [
      "Write or call and name the class. The office will say whether that class is open.",
      "School notices, including parent meetings, are also sent on Stucare.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/gallery/science-class.jpg", alt: "Students on campus" },
    ],
  },
  facilities: {
    kicker: "Campus life",
    title: "Infrastructure and facilities",
    text: "The Mainpuri CBSE campus lists science laboratories, a computer laboratory, and an auditorium for gatherings.",
    paragraphs: [
      "The published rooms are the biology lab, chemistry lab, physics lab, and computer lab.",
      "The ICSE school lists labs, smart classrooms, a library, sports, a hostel, and GPS buses.",
      "Address of the Mainpuri campus: Ashok Nagar, Kurawali Road, Mainpuri, Uttar Pradesh 205001.",
    ],
    photos: [
      { src: "/gallery/biology-lab.jpg", alt: "Biology laboratory" },
      { src: "/gallery/chemistry-lab.jpg", alt: "Chemistry laboratory" },
      { src: "/gallery/computer-lab.jpg", alt: "Computer laboratory" },
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
    ],
  },
  activities: {
    kicker: "Campus life",
    title: "Activities",
    text: "Sport, art, debate, and house activities are part of the school day beside the syllabus.",
    paragraphs: [
      "The academy describes learning by activity so that each child can take part, with mentoring beside the classroom.",
      "Named clubs and the weekly games timetable are kept at the campus. They are not printed as a fixed public list.",
      "Photographs of school life are shared with parents on Stucare.",
    ],
    photos: [
      { src: "/gallery/science-class.jpg", alt: "Students taking part in a school activity" },
      { src: "/gallery/computer-lab.jpg", alt: "Students in a campus activity room" },
    ],
  },
  wellness: {
    kicker: "Campus life",
    title: "Health, safety, and wellness",
    text: "Discipline, routine, and care for the individual child are part of the published values.",
    paragraphs: [
      "The early years are described as a play-way start with care and routine. Older classes add responsibility and morality beside the syllabus.",
      "A medical-room timetable is not published on the homepage. Ask the office about first aid and who to call if a child is unwell.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/gallery/science-class.jpg", alt: "Students on campus" },
    ],
  },
  "student-life": {
    kicker: "Campus life",
    title: "Student life",
    text: "The school day joins the syllabus with activity, play, laboratories, and the habits of discipline and hard work.",
    paragraphs: [
      "Parents follow attendance, homework, fees, and messages on Stucare.",
      "The auditorium on the Mainpuri campus is used for school gatherings.",
      "For a visit, name the school and the class when you call. " + desk,
    ],
    photos: [
      { src: "/gallery/science-class.jpg", alt: "Students during the school day" },
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
    ],
  },
  events: {
    kicker: "News",
    title: "Events",
    text: "School events and parent meetings are announced by the campus and on Stucare.",
    paragraphs: [
      "One published notice set the Genius Wing parent-teacher meeting for 29 November 2026, 10:00 am to 12:00 noon, for annual and pre-board examinations, Classes 6 to 12.",
      "Further dates are sent to parents on the app. They are not all copied onto this page.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/gallery/science-class.jpg", alt: "Students at a school gathering" },
    ],
  },
  gallery: {
    kicker: "News",
    title: "Media gallery",
    text: "Photographs of the Mainpuri campus and of school events. The files are saved on this website.",
    paragraphs: [
      "The pictures show the CBSE building, the ICSE building, the computer lab, and the science laboratories.",
      "A demo photograph is used for Agra until the office uploads the Agra building picture.",
    ],
  },
  circulars: {
    kicker: "News",
    title: "Circulars and notices",
    text: "Notices go to parents on Stucare, and selected notes are published on the academy site.",
    paragraphs: [
      "Notice of 26 November 2026: the Genius Wing parent-teacher meeting for annual and pre-board examinations, Classes 6 to 12, was set for Sunday 29 November 2026, 10:00 am to 12:00 noon.",
      "Leave is applied on the app. School messages arrive as notifications.",
      desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/header/building-2.jpg", alt: "ICSE school building in Mainpuri" },
    ],
  },
  feedback: {
    kicker: "Contact",
    title: "Feedback and grievance",
    text: "Write to the campus and name the school, the class, and the matter.",
    paragraphs: [
      "Email drk3samainpuri@gmail.com for the Mainpuri CBSE academy. Call +91 94584 73347 or +91 83958 82403.",
      "ICSE desk: +91 74172 21513.",
      "You can also use the enquiry form on this website. Choose the type of enquiry and write the school in the message.",
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus building" },
      { src: "/header/building-2.jpg", alt: "ICSE school building in Mainpuri" },
    ],
  },
  map: {
    kicker: "Contact",
    title: "Map and directions",
    text: "The Mainpuri campus is at Ashok Nagar, Kurawali Road, Mainpuri, Uttar Pradesh 205001.",
    paragraphs: [
      "ICSE Dr. Kiran Saujiya School uses the same road, with entry from Gate No. 6.",
      "Dr. Kiran Saujiya School Taj City Agra: Taj City, Agra. Admission desk: +91 74172 21513. The office can add the full street address in Admin.",
      "Office hours published for KSA Mainpuri: Monday to Saturday, on school working days. " + desk,
    ],
    photos: [
      { src: "/gallery/campus-building.jpg", alt: "Mainpuri campus on Kurawali Road" },
      { src: "/header/building-1.jpg", alt: "Demo photograph for the Agra campus" },
    ],
  },
};
