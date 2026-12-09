import { courses, getBlock, validateCatalog } from "../lib/content";
import { blockIssues, topicIssues } from "../lib/quality";

validateCatalog();
let failures = 0;
const checkedBlocks = new Set<string>();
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
  failures += counts.missing;

  const issues: string[] = [];
  for (const topic of topics) {
    const blocks = topic.blocks.map(getBlock);
    for (const block of blocks) {
      if (checkedBlocks.has(block.id)) continue;
      checkedBlocks.add(block.id);
      issues.push(...blockIssues(block));
    }
    issues.push(...topicIssues(`${course.id}/${topic.id}`, blocks));
  }
  for (const issue of issues) console.log("  quality:", issue);
  failures += issues.length;
}
if (failures) {
  console.log(`${failures} problem(s) found.`);
  process.exitCode = 1;
}
