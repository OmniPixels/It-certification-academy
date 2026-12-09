import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, courseTopics, getCourse, getBlock } from "@/lib/content";
import { Lecture } from "@/components/lecture";
import { TopicLink } from "@/components/study-navigation";

type Props = { params: Promise<{ course: string; domain: string; topic: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return courses.flatMap(course => courseTopics(course).map(item => ({ course: course.id, domain: item.domain, topic: item.topic.id })));
}
export async function generateMetadata({ params }: Props) {
  const { course, domain, topic } = await params;
  return { title: getCourse(course)?.domains.find(d => d.id === domain)?.topics.find(t => t.id === topic)?.title };
}

export default async function TopicPage({ params }: Props) {
  const route = await params;
  const course = getCourse(route.course);
  if (!course) notFound();
  const topics = courseTopics(course);
  const index = topics.findIndex(item => item.domain === route.domain && item.topic.id === route.topic);
  if (index < 0) notFound();
  const item = topics[index];
  const blocks = item.topic.blocks.map(getBlock);
  const domain = course.domains.find(d => d.id === route.domain)!;
  const previous = topics[index - 1];
  const next = topics[index + 1];
  return <>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Academy</Link> <span aria-hidden="true">/</span> <Link href={`/courses/${course.id}/`}>{course.shortTitle}</Link> <span aria-hidden="true">/</span> {domain.title}</nav>
    <div className="study-layout">
      <aside><details open><summary>Course lessons</summary>{topics.map(topic => <TopicLink key={topic.href} topic={topic} />)}</details></aside>
      <div className="lesson">
        <h1>{item.title}</h1>
        <p className="muted">{blocks.reduce((total, block) => total + block.metadata.minutes, 0)} min · {domain.title}</p>
        <Lecture key={item.href} blocks={blocks} href={item.href} />
        <nav aria-label="Lesson navigation" className="lesson-actions">
          {previous && <Link className="button" href={previous.href}>← {previous.title}</Link>}
          <Link className="button" href={`/courses/${course.id}/`}>Back to syllabus</Link>
          {next && <Link className="button primary" href={next.href}>{next.title} →</Link>}
        </nav>
      </div>
    </div>
  </>;
}
