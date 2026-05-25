import { describe, expect, it } from 'vitest';
import { n8nJsonToMermaid } from '@/lib/services/mermaid';

describe('n8nJsonToMermaid', () => {
  it('returns an empty-state diagram when no nodes', () => {
    const out = n8nJsonToMermaid({ nodes: [], connections: {} });
    expect(out).toBe('flowchart TD\n  empty[No nodes in workflow]');
  });

  it('returns an empty-state diagram when nodes is missing', () => {
    const out = n8nJsonToMermaid({});
    expect(out).toContain('No nodes in workflow');
  });

  it('renders nodes with sequential ids and edges', () => {
    const out = n8nJsonToMermaid({
      nodes: [
        { name: 'Trigger', type: 'manual' },
        { name: 'HTTP Request', type: 'http' },
        { name: 'Respond', type: 'webhook' },
      ],
      connections: {},
    });
    expect(out).toMatch(/^flowchart TD\n/);
    expect(out).toContain('n0["Trigger"]');
    expect(out).toContain('n1["HTTP Request"]');
    expect(out).toContain('n2["Respond"]');
    expect(out).toContain('n0 --> n1');
    expect(out).toContain('n1 --> n2');
  });

  it('escapes double quotes in node names by replacing with single quotes', () => {
    const out = n8nJsonToMermaid({
      nodes: [{ name: 'Say "Hi"', type: 'set' }],
    });
    expect(out).toContain(`n0["Say 'Hi'"]`);
    expect(out).not.toContain('Say "Hi"]');
  });

  it('renders single node without edges', () => {
    const out = n8nJsonToMermaid({
      nodes: [{ name: 'Solo', type: 'manual' }],
    });
    expect(out).toContain('n0["Solo"]');
    expect(out).not.toContain('-->');
  });
});
