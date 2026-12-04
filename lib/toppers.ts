export type Topper = {
  name: string;
  section: string;
  percent: number;
  photo: string;
};

export type TopperGroup = {
  id: string;
  label: string;
  students: Topper[];
};

export const topperSession = "2025–26";

export const topperGroups: TopperGroup[] = [
  {
    id: "class-10",
    label: "Class 10",
    students: [
      { name: "Pragati Yadav", section: "10th-A", percent: 96, photo: "/toppers/pragati-yadav-10th-a.jpg" },
      { name: "Aditya Kumar", section: "10th-A", percent: 95.8, photo: "/toppers/aditya-kumar-10th-a.jpg" },
      { name: "Pratyush Pratap Singh", section: "10th-A", percent: 95.8, photo: "/toppers/pratyush-pratap-singh-10th-a.jpg" },
      { name: "Ayush Yadav", section: "10th-A", percent: 95.6, photo: "/toppers/ayush-yadav-10th-a.jpg" },
      { name: "Saksham Verma", section: "10th-A", percent: 95.6, photo: "/toppers/saksham-verma-10th-a.jpg" },
      { name: "Rishabh Pal", section: "10th-A", percent: 94.8, photo: "/toppers/rishabh-pal-10th-a.jpg" },
      { name: "Jayant Kumar", section: "10th-A", percent: 94.6, photo: "/toppers/jayant-kumar-10th-a.jpg" },
      { name: "Beekesh", section: "10th-A", percent: 94.2, photo: "/toppers/beekesh-10th-a.jpg" },
      { name: "Saksham Gupta", section: "10th-A", percent: 94.2, photo: "/toppers/saksham-gupta-10th-a.jpg" },
      { name: "Shivek Kumar", section: "10th-A", percent: 93.6, photo: "/toppers/shivek-kumar-10th-a.jpg" },
      { name: "Veenesh Kumar", section: "10th-A", percent: 93.6, photo: "/toppers/veenesh-kumar-10th-a.jpg" },
      { name: "Vaishnav Kumar", section: "10th-A", percent: 93.4, photo: "/toppers/vaishnav-kumar-10th-a.jpg" },
      { name: "Shreya Singh", section: "10th-A", percent: 93.2, photo: "/toppers/shreya-singh-10th-a.jpg" },
      { name: "Rishabh Rajput", section: "10th-A", percent: 93, photo: "/toppers/rishabh-rajput-10th-a.jpg" },
      { name: "Aryan Singh Rajput", section: "10th-A", percent: 92.2, photo: "/toppers/aryan-singh-rajput-10th-a.jpg" },
      { name: "Arjun", section: "10th-A", percent: 92, photo: "/toppers/arjun-10th-a.jpg" },
      { name: "Shaurya Yadav", section: "10th-A", percent: 92, photo: "/toppers/shaurya-yadav-10th-a.jpg" },
      { name: "Ritik Kumar", section: "10th-A", percent: 91.8, photo: "/toppers/ritik-kumar-10th-a.jpg" },
      { name: "Shreyansh Mishra", section: "10th-A", percent: 91.8, photo: "/toppers/shreyansh-mishra-10th-a.jpg" },
      { name: "Deeksha Yadav", section: "10th-A", percent: 91.4, photo: "/toppers/deeksha-yadav-10th-a.jpg" },
      { name: "Raman Pratap", section: "10th-A", percent: 91.4, photo: "/toppers/raman-pratap-10th-a.jpg" },
      { name: "Mradul Gupta", section: "10th-A", percent: 91.2, photo: "/toppers/mradul-gupta-10th-a.jpg" },
      { name: "Tanishq Shakya", section: "10th-A", percent: 91, photo: "/toppers/tanishq-shakya-10th-a.jpg" },
      { name: "Arijit Singh", section: "10th-A", percent: 90.8, photo: "/toppers/arijit-singh-10th-a.jpg" },
      { name: "Harshika Yadav", section: "10th-A", percent: 90.8, photo: "/toppers/harshika-yadav-10th-a.jpg" },
      { name: "Prashant Yadav", section: "10th-A", percent: 90.8, photo: "/toppers/prashant-yadav-10th-a.jpg" },
      { name: "Uddesh Yadav", section: "10th-A", percent: 90.8, photo: "/toppers/uddesh-yadav-10th-a.jpg" },
      { name: "Piyush Yadav", section: "10th-A", percent: 90.6, photo: "/toppers/piyush-yadav-10th-a.jpg" },
      { name: "Samarth Pal", section: "10th-A", percent: 90.6, photo: "/toppers/samarth-pal-10th-a.jpg" },
    ],
  },
  {
    id: "class-12",
    label: "Class 12",
    students: [
      { name: "Prashant Yadav", section: "12th-D", percent: 96.6, photo: "/toppers/prashant-yadav-12th-d.jpg" },
      { name: "Janvi Shakya", section: "12th-B", percent: 94.2, photo: "/toppers/janvi-shakya-12th-b.jpg" },
      { name: "Alisha Nigam", section: "12th-D", percent: 93.8, photo: "/toppers/alisha-nigam-12th-d.jpg" },
      { name: "Shivansh Kumar", section: "12th-D", percent: 93.6, photo: "/toppers/shivansh-kumar-12th-d.jpg" },
      { name: "Vaishnavi", section: "12th-B", percent: 92.6, photo: "/toppers/vaishnavi-12th-b.jpg" },
      { name: "Bhanu Pratap Singh", section: "12th-A", percent: 90.4, photo: "/toppers/bhanu-pratap-singh-12th-a.jpg" },
    ],
  },
  {
    id: "early",
    label: "Early years",
    students: [
      { name: "Advik Singh", section: "UKG-D", percent: 100, photo: "/toppers/advik-singh-ukg-d.jpg" },
      { name: "Bhargavi Tyagi", section: "UKG-A", percent: 100, photo: "/toppers/bhargavi-tyagi-ukg-a.jpg" },
      { name: "Kavya Pal", section: "LKG-J", percent: 100, photo: "/toppers/kavya-pal-lkg-j.jpg" },
      { name: "Prakhar Pratap Singh", section: "UKG-S", percent: 100, photo: "/toppers/prakhar-pratap-singh-ukg-s.jpg" },
      { name: "Varun Singh Chauhan", section: "LKG-A", percent: 100, photo: "/toppers/varun-singh-chauhan-lkg-a.jpg" },
      { name: "Rudransh Dixit", section: "NUR-A", percent: 99.7, photo: "/toppers/rudransh-dixit-nur-a.jpg" },
    ],
  },
  {
    id: "primary",
    label: "Classes 1 to 5",
    students: [
      { name: "Akshat Pratap", section: "2nd-B", percent: 99.6, photo: "/toppers/akshat-pratap-2nd-b.jpg" },
      { name: "Krishna", section: "2nd-A", percent: 99.6, photo: "/toppers/krishna-2nd-a.jpg" },
      { name: "Varun Pratap", section: "1st-A", percent: 99.6, photo: "/toppers/varun-pratap-1st-a.jpg" },
      { name: "Anushka Yadav", section: "1st-B", percent: 99.5, photo: "/toppers/anushka-yadav-1st-b.jpg" },
      { name: "Abhyam", section: "1st-D", percent: 98.6, photo: "/toppers/abhyam-1st-d.jpg" },
      { name: "Gillchrist Katheriya", section: "2nd-C", percent: 97.3, photo: "/toppers/gillchrist-katheriya-2nd-c.jpg" },
      { name: "Vedansh Chauhan", section: "1st-C", percent: 97.3, photo: "/toppers/vedansh-chauhan-1st-c.jpg" },
    ],
  },
  {
    id: "middle",
    label: "Classes 6 to 8",
    students: [
      { name: "Shivam Singh", section: "6th-B", percent: 99.1, photo: "/toppers/shivam-singh-6th-b.jpg" },
      { name: "Riya", section: "8th-D", percent: 97.5, photo: "/toppers/riya-8th-d.jpg" },
      { name: "Shauryawart", section: "8th-G", percent: 96.7, photo: "/toppers/shauryawart-8th-g.jpg" },
      { name: "Harsh Kumar", section: "8th-G", percent: 96.5, photo: "/toppers/harsh-kumar-8th-g.jpg" },
      { name: "Aditya", section: "8th-B", percent: 96, photo: "/toppers/aditya-8th-b.jpg" },
      { name: "Akshata Chauhan", section: "6th-D", percent: 95.8, photo: "/toppers/akshata-chauhan-6th-d.jpg" },
      { name: "Vivek Kumar", section: "6th-A", percent: 95.8, photo: "/toppers/vivek-kumar-6th-a.jpg" },
      { name: "Shubh", section: "8th-C", percent: 94.1, photo: "/toppers/shubh-8th-c.jpg" },
      { name: "Mannat Chaudhary", section: "6th-G", percent: 93.7, photo: "/toppers/mannat-chaudhary-6th-g.jpg" },
      { name: "Anushka Rajput", section: "8th-A", percent: 93.2, photo: "/toppers/anushka-rajput-8th-a.jpg" },
      { name: "Krishna Yadav", section: "8th-G", percent: 92.8, photo: "/toppers/krishna-yadav-8th-g.jpg" },
      { name: "Anushka Rajput", section: "6th-C", percent: 92.4, photo: "/toppers/anushka-rajput-6th-c.jpg" },
      { name: "Utkarsh Pal", section: "6th-G", percent: 91.2, photo: "/toppers/utkarsh-pal-6th-g.jpg" },
    ],
  },
  {
    id: "nine-eleven",
    label: "Classes 9 and 11",
    students: [
      { name: "Saumya Rajpoot", section: "9th-A", percent: 97.5, photo: "/toppers/saumya-rajpoot-9th-a.jpg" },
      { name: "Kunal Chaudhary", section: "9th-G", percent: 96.5, photo: "/toppers/kunal-chaudhary-9th-g.jpg" },
      { name: "Poornima Singh", section: "9th-G", percent: 96.1, photo: "/toppers/poornima-singh-9th-g.jpg" },
      { name: "Sukrati Pal", section: "11th-B", percent: 95.3, photo: "/toppers/sukrati-pal-11th-b.jpg" },
      { name: "Abhinav Tiwari", section: "9th-B", percent: 95, photo: "/toppers/abhinav-tiwari-9th-b.jpg" },
      { name: "Mukti Dubey", section: "11th-D", percent: 94.6, photo: "/toppers/mukti-dubey-11th-d.jpg" },
      { name: "Abhay Singh", section: "11th-A", percent: 94.1, photo: "/toppers/abhay-singh-11th-a.jpg" },
      { name: "Maria Husain", section: "11th-A", percent: 94.1, photo: "/toppers/maria-husain-11th-a.jpg" },
      { name: "Ankit", section: "11th-A", percent: 93.6, photo: "/toppers/ankit-11th-a.jpg" },
      { name: "Tanishka Pal", section: "9th-G", percent: 90.8, photo: "/toppers/tanishka-pal-9th-g.jpg" },
      { name: "Abhinav Shakya", section: "11th-B", percent: 89.3, photo: "/toppers/abhinav-shakya-11th-b.jpg" },
      { name: "Kajal", section: "11th-G", percent: 89.3, photo: "/toppers/kajal-11th-g.jpg" },
      { name: "Anshika", section: "9th-D", percent: 88.6, photo: "/toppers/anshika-9th-d.jpg" },
      { name: "Moh. Jubair", section: "9th-C", percent: 87.6, photo: "/toppers/moh-jubair-9th-c.jpg" },
      { name: "Deepak Kumar", section: "11th-M", percent: 85.5, photo: "/toppers/deepak-kumar-11th-m.jpg" },
    ],
  },
];
