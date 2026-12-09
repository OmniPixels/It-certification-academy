import Link from "next/link";
import { courses, courseTopics, validateCatalog } from "@/lib/content";
import { ContinueLearning, CourseProgress } from "@/components/study-navigation";

export default function Home() {
  validateCatalog();
  return <>
    <section className="hero">
      <div>
        <h1>Personal IT<br />Certification Academy</h1>
        <p>Study at your own pace with original lectures, live narration and practice questions.</p>
        <ContinueLearning topics={courses.flatMap(courseTopics)} />
      </div>
    </section>
    <section id="courses" aria-labelledby="courses-heading">
      <h2 id="courses-heading">Courses</h2>
      <div className="catalog">
        {courses.map(course => <article className="course-card" key={course.id}>
          <span className="exam-code">{course.shortTitle}</span>
          <h3><Link href={`/courses/${course.id}/`}>{course.title}</Link></h3>
          <p>{course.description}</p>
          <CourseProgress topics={courseTopics(course)} />
          <Link className="course-link" href={`/courses/${course.id}/`}>View syllabus <span aria-hidden="true">→</span></Link>
        </article>)}
      </div>
    </section>
  </>;
}
