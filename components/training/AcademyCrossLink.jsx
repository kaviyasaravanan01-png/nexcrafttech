import Link from "next/link";

export function CoursesToAcademyNote({ academy }) {
  if (!academy) return null;
  return (
    <p className="tc-cross-link">
      Looking for a deeper, longer programme in this area? See{" "}
      <Link href={`/training/${academy.slug}`}>{academy.title} at NexCraft Academy</Link>
    </p>
  );
}

export function AcademyToCoursesNote({ courses }) {
  if (!courses?.length) return null;
  return (
    <p className="academy-cross-link">
      Looking for a shorter course instead? See{" "}
      {courses.map((course, index) => (
        <span key={course.slug}>
          {index > 0 ? (index === courses.length - 1 ? " or " : ", ") : null}
          <Link href={`/courses/${course.slug}`}>{course.title} in our short-course catalog</Link>
        </span>
      ))}
      .
    </p>
  );
}
