/** Lightweight n8n JSON → Mermaid flowchart (supporting visual for reviewers). */
export function n8nJsonToMermaid(workflow: {
  nodes?: { name: string; type: string }[];
  connections?: Record<string, unknown>;
}): string {
  const nodes = workflow.nodes ?? [];
  if (nodes.length === 0) {
    return 'flowchart TD\n  empty[No nodes in workflow]';
  }
  const lines = ['flowchart TD'];
  nodes.forEach((n, i) => {
    const id = `n${i}`;
    const label = n.name.replace(/"/g, "'");
    lines.push(`  ${id}["${label}"]`);
  });
  for (let i = 0; i < nodes.length - 1; i++) {
    lines.push(`  n${i} --> n${i + 1}`);
  }
  return lines.join('\n');
}
