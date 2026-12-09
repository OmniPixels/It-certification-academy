import { courses, courseTopics } from "@/lib/content";
import { ReviewList } from "@/components/study-navigation";
export const metadata = { title: "Review" };
export default function ReviewPage() {
  return <><h1>Review</h1><ReviewList topics={courses.flatMap(courseTopics)} /></>;
}
