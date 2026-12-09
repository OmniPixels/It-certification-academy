import { courses, getBlock, validateCatalog } from "../lib/content";
validateCatalog();
let missing = 0;
for (const course of courses) {
  const topics = course.domains.flatMap(d => d.topics);
  if (!course.outline.verified) {
    console.log(course.shortTitle, "outline pending", topics.length + " topic(s)", "coverage unknown");
    continue;
  }
  const counts = Object.fromEntries(["missing", "drafted", "reviewed"].map(status => [status, 0]));
  for (const objective of course.domains.flatMap(d => d.objectives)) {
    const covering = topics.filter(t => t.objectiveIds.includes(objective.id)).flatMap(t => t.blocks.map(getBlock));
    const matching = covering.filter(b => b.metadata.objectives.includes(objective.id));
    const reviewed = matching.some(b => b.metadata.status === "reviewed" && b.questions.some(q => q.objectiveIds.includes(objective.id)));
    counts[reviewed ? "reviewed" : matching.length ? "drafted" : "missing"]++;
  }
  console.log(course.shortTitle, "verified outline", topics.length + " topic(s)", counts);
  missing += counts.missing;
}
if (missing) process.exitCode = 1;
