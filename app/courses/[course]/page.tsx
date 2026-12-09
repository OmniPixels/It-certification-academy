import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, courseTopics, getCourse } from "@/lib/content";
import { CourseProgress, TopicLink } from "@/components/study-navigation";

type Props = { params: Promise<{ course: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return courses.map(course => ({ course: course.id })); }
export async function generateMetadata({ params }: Props) { return { title: getCourse((await params).course)?.shortTitle }; }

export default async function CoursePage({ params }: Props) {
  const course = getCourse((await params).course);
  if (!course) notFound();
  const topics = courseTopics(course);
  return <>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Academy</Link> <span aria-hidden="true">/</span> {course.shortTitle}</nav>
    <h1>{course.title}</h1>
    <p className="intro">{course.description}</p>
    <CourseProgress topics={topics} />
    <p className="outline"><a href={course.outline.url}>Official exam outline ↗</a>{course.outline.effectiveDate && ` · Effective ${course.outline.effectiveDate}`}</p>
    {course.outline.note && <p className="notice">{course.outline.note}</p>}
    <h2>Syllabus</h2>
    {course.domains.map(domain => {
      const available = topics.filter(topic => topic.domain === domain.id);
      const weight = Array.isArray(domain.weight) ? `${domain.weight[0]}–${domain.weight[1]}%` : domain.weight === null ? "" : `${domain.weight}%`;
      return <details className="domain" key={domain.id} open={available.length > 0}>
        <summary>{domain.title} {weight && <small>{weight}</small>}</summary>
        <p className="muted">{available.length ? `${available.length} published ${available.length === 1 ? "lesson" : "lessons"}` : "Lectures pending"}</p>
        {available.map(topic => <TopicLink key={topic.href} topic={topic} />)}
        <ul className="objectives">{domain.objectives.map(obj => {
          const referenced = available.some(item => item.topic.objectiveIds.includes(obj.id));
          return <li key={obj.id}>{obj.description} <small>{referenced ? "Study material available" : "Pending"}</small></li>;
        })}</ul>
      </details>;
    })}
    {!course.domains.length && <p>Objective mapping is pending the detailed exam blueprint.</p>}
  </>;
}
