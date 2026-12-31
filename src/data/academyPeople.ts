/**
 * Mentor and student-story records for academy pages.
 * Show an entry only when consent is true.
 */

export type AcademyMentor = {
  name: string;
  role: string;
  years: string;
  background: string;
  quote: string;
  photo: string;
  photoPosition?: string;
  consent: boolean;
};

export type AcademyStudentStory = {
  name: string;
  course: string;
  label: string;
  quote: string;
  photo: string;
  photoPosition?: string;
  consent: boolean;
};

export const ACADEMY_MENTORS: AcademyMentor[] = [
  {
    name: "Manikandan Arunachalam",
    role: "Senior Software Engineer",
    years: "15 years",
    background: "Full Stack Development",
    quote: "",
    photo: "/images/tutors/Manikandan Arunachalam.jpeg",
    photoPosition: "50% 50%",
    consent: true,
  },
  {
    name: "Anand Elangovan",
    role: "AI/ML Engineer",
    years: "8 years",
    background: "AI & Data Science/ML",
    quote: "",
    photo: "/images/tutors/Anand Elangovan.jpeg",
    photoPosition: "50% 50%",
    consent: true,
  },
  {
    name: "Rajeshwari Sridhar",
    role: "AI/ML Engineer",
    years: "13 years",
    background: "AI & Data Science/ML",
    quote: "",
    photo: "/images/tutors/Rajeshwari Sridhar.jpeg",
    photoPosition: "50% 12%",
    consent: true,
  },
  {
    name: "Kumaran M",
    role: "Backend Engineer",
    years: "10 years",
    background: "Backend & Software Testing",
    quote: "",
    photo: "/images/tutors/Kumaran M.jpeg",
    photoPosition: "50% 50%",
    consent: true,
  },
  {
    name: "Thamaraiselvan Sampath",
    role: "Assistant Manager",
    years: "8 years",
    background: "Software Testing",
    quote: "",
    photo: "/images/tutors/Thamaraiselvan Sampath.jpeg",
    photoPosition: "50% 18%",
    consent: true,
  },
];

export const STUDENT_STORIES: AcademyStudentStory[] = [
  {
    name: "Sirisha Yadav",
    course: "Software Testing",
    label: "Recent graduate",
    quote: "I am happy to share that I have been selected as a Software Tester. Thanks to Nexcraft Technologies, MGR Nagar, KK Nagar, for the support and guidance. The training helped me improve my knowledge of Manual Testing, Automation Testing, Selenium, Java, and SQL. The practical sessions were very useful for interview preparation. Special thanks to Anand Sir and the placement team for their continuous support. I would definitely recommend Nexcraft Technologies to beginners looking to enter the IT field.",
    photo: "/images/studentphoto/Sirisha Yadav.jpg",
    photoPosition: "50% 8%",
    consent: true,
  },
  {
    name: "Nandhini M",
    course: "Java Full Stack",
    label: "Recent graduate",
    quote: "I completed my Java Full Stack course at Nexcraft Technologies, KK Nagar. The training was good, and I gained practical knowledge of Java, SQL, Spring Boot, and web development. The placement guidance was also helpful. Thank you to the entire team!",
    photo: "/images/studentphoto/Nandhini M.jpg",
    photoPosition: "50% 10%",
    consent: true,
  },
  {
    name: "Raghavarshini M V",
    course: "Java Full Stack",
    label: "Recent graduate",
    quote: "I had a very good learning experience at Nexcraft Technologies, MGR Nagar, KK Nagar. The Java Full Stack sessions were clear and practical. The concepts were explained with real-time examples, and we got good hands-on practice. Jeyaragu Sir was very supportive and helped us understand difficult topics easily. The interview preparation and resume guidance were also useful. Overall, a good place to learn and improve technical skills.",
    photo: "/images/studentphoto/Raghavarshini M V.jpg",
    photoPosition: "42% 18%",
    consent: true,
  },
  {
    name: "Vijay Guru",
    course: "Java Full Stack",
    label: "Recent graduate",
    quote: "I recently completed Java Full Stack training at Nexcraft Technologies. The course covered Core Java, OOPS, Spring Boot, and SQL. I particularly liked the coding exercises and practical assignments. The training helped me build a strong foundation in Java development.",
    photo: "/images/studentphoto/Vijay Guru.jpg",
    photoPosition: "50% 18%",
    consent: true,
  },
  {
    name: "Logadharshini",
    course: "Java Full Stack",
    label: "Recent graduate",
    quote: "My experience at Nexcraft Technologies, MGR Nagar, KK Nagar, was really good. The classes were well structured, and I got the opportunity to practise coding regularly. The trainers were friendly and cleared our doubts whenever required. Rajeshwari Ma'am provided good guidance throughout the course. The placement team also helped with mock interviews and resume preparation. Thank you for the support!",
    photo: "/images/studentphoto/Logadharshini.jpg",
    photoPosition: "50% 20%",
    consent: true,
  },
  {
    name: "Tamil Arasan",
    course: "Data Science with AI",
    label: "Recent graduate",
    quote: "I joined the Data Science with AI course at Nexcraft Technologies, KK Nagar. The course covers Python, SQL, Excel, Power BI, Machine Learning, and Generative AI. The practical sessions are informative and help me understand the concepts better. Special thanks to Kumaran Sir for his guidance and support. It has been a useful learning experience, and I look forward to applying these skills in real-world projects.",
    photo: "/images/studentphoto/Tamil Arasan.jpg",
    photoPosition: "50% 22%",
    consent: true,
  },
  {
    name: "J. Saravanan",
    course: "Python & Data Science",
    label: "Recent graduate",
    quote: "The training at Nexcraft Technologies is very useful. I am learning Python, SQL, Data Science, and AI concepts step by step. The explanations are clear, and the practical sessions help me understand the topics better. Overall, I am satisfied with the learning experience.",
    photo: "/images/studentphoto/J. Saravanan.jpg",
    photoPosition: "50% 16%",
    consent: true,
  },
  {
    name: "Tharshini Ramalingam",
    course: "Data Science with AI",
    label: "Recent graduate",
    quote: "I joined the Data Science with AI course at Nexcraft Technologies, MGR Nagar, KK Nagar. The faculty members are friendly and supportive. They explain the tools with practical examples, which makes learning easier. I am happy with my decision to join Nexcraft Technologies. Thank you to the entire team for the guidance and encouragement!",
    photo: "/images/studentphoto/Tharshini Ramalingam.jpg",
    photoPosition: "50% 18%",
    consent: true,
  },
];

export function getConsentedMentors(): AcademyMentor[] {
  return ACADEMY_MENTORS.filter((mentor) => mentor.consent);
}

export function getConsentedStudentStories(): AcademyStudentStory[] {
  return STUDENT_STORIES.filter((story) => story.consent);
}
