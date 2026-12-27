/**
 * Mentor and student-story records for academy pages.
 * Show an entry only when consent is true.
 */

export type AcademyMentor = {
  name: string;
  role: string;
  quote: string;
  photo: string;
  consent: boolean;
};

export type AcademyStudentStory = {
  name: string;
  course: string;
  quote: string;
  photo: string;
  consent: boolean;
};

export const ACADEMY_MENTORS: AcademyMentor[] = [];

export const STUDENT_STORIES: AcademyStudentStory[] = [
  {
    name: "Sirisha Yadav",
    course: "Software Testing",
    quote: "I am happy to share that I have been selected as a Software Tester. Thanks to Nexcraft Technologies, MGR Nagar, KK Nagar, for the support and guidance.\n\nThe training helped me improve my knowledge of Manual Testing, Automation Testing, Selenium, Java, and SQL. The practical sessions were very useful for interview preparation.\n\nSpecial thanks to Anand Sir and the placement team for their continuous support. I would definitely recommend Nexcraft Technologies to beginners looking to enter the IT field.",
    photo: "",
    consent: false,
  },
  {
    name: "Nandhini M",
    course: "Java Full Stack",
    quote: "I completed my Java Full Stack course at Nexcraft Technologies, KK Nagar. The training was good, and I gained practical knowledge of Java, SQL, Spring Boot, and web development. The placement guidance was also helpful. Thank you to the entire team!",
    photo: "",
    consent: false,
  },
  {
    name: "Raghavarshini M V",
    course: "Java Full Stack",
    quote: "I had a very good learning experience at Nexcraft Technologies, MGR Nagar, KK Nagar. The Java Full Stack sessions were clear and practical. The concepts were explained with real-time examples, and we got good hands-on practice.\n\nJeyaragu Sir was very supportive and helped us understand difficult topics easily. The interview preparation and resume guidance were also useful. Overall, a good place to learn and improve technical skills.",
    photo: "",
    consent: false,
  },
  {
    name: "Vijay Guru",
    course: "Java Full Stack",
    quote: "I recently completed Java Full Stack training at Nexcraft Technologies. The course covered Core Java, OOPS, Spring Boot, and SQL. I particularly liked the coding exercises and practical assignments. The training helped me build a strong foundation in Java development.",
    photo: "",
    consent: false,
  },
  {
    name: "Logadharshini",
    course: "Java Full Stack",
    quote: "My experience at Nexcraft Technologies, MGR Nagar, KK Nagar, was really good.\n\nThe classes were well structured, and I got the opportunity to practise coding regularly. The trainers were friendly and cleared our doubts whenever required.\n\nRajeshwari Ma'am provided good guidance throughout the course. The placement team also helped with mock interviews and resume preparation.\n\nThank you for the support!",
    photo: "",
    consent: false,
  },
  {
    name: "Tamil Arasan",
    course: "Data Science with AI",
    quote: "I joined the Data Science with AI course at Nexcraft Technologies, KK Nagar. The course covers Python, SQL, Excel, Power BI, Machine Learning, and Generative AI.\n\nThe practical sessions are informative and help me understand the concepts better. Special thanks to Kumaran Sir for his guidance and support.\n\nIt has been a useful learning experience, and I look forward to applying these skills in real-world projects.",
    photo: "",
    consent: false,
  },
  {
    name: "J. Saravanan",
    course: "Python & Data Science",
    quote: "The training at Nexcraft Technologies is very useful. I am learning Python, SQL, Data Science, and AI concepts step by step. The explanations are clear, and the practical sessions help me understand the topics better. Overall, I am satisfied with the learning experience.",
    photo: "",
    consent: false,
  },
  {
    name: "Tharshini Ramalingam",
    course: "Data Science with AI",
    quote: "I joined the Data Science with AI course at Nexcraft Technologies, MGR Nagar, KK Nagar. The faculty members are friendly and supportive. They explain the tools with practical examples, which makes learning easier.\n\nI am happy with my decision to join Nexcraft Technologies. Thank you to the entire team for the guidance and encouragement!",
    photo: "",
    consent: false,
  },
];

export function getConsentedMentors(): AcademyMentor[] {
  return ACADEMY_MENTORS.filter((mentor) => mentor.consent);
}

export function getConsentedStudentStories(): AcademyStudentStory[] {
  return STUDENT_STORIES.filter((story) => story.consent);
}
